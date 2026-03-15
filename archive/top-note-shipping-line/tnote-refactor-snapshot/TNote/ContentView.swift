//
//  ContentView.swift
//  TNote
//
//  Created by Zachary Sturman on 3/13/25.
//
import SwiftUI
import SwiftData

enum StackItem: Hashable {
    case card(PlainCard)
    case folder(Folder)
}

struct ContentView: View {
    @EnvironmentObject var cardManager: CardManager
    @EnvironmentObject var folderManager: FolderManager
    @EnvironmentObject var tagManager: TagManager
    
    // Query folders and all cards from your model.
    @Query(sort: \Folder.name) var folders: [Folder]
    @Query(sort: \PlainCard.createdAt) var allCards: [PlainCard]
    
    @State private var showNewFolderInput: Bool = false
    @State var urlId: String = ""
    
    @State private var stackPath: [StackItem] = []
    
    var body: some View {
        NavigationSplitView {
            
            ZStack(alignment: .bottomLeading) {
                FoldersAndTagsList()
#if os(macOS)
                
                Button {
                    showNewFolderInput.toggle()
                } label: {
                    HStack {
                        Image(systemName: "folder.badge.plus")
                        Text("New Folder")
                    }
                }
                .buttonStyle(.borderless)
                .padding(10)
                
                .navigationSplitViewColumnWidth(min: 180, ideal: 200)
                .navigationTitle("Folders")
#endif
            }
            
        } content: {
        
             
                    List {
                        
                        CardListsSection(header: "Enqueue", cards: filteredCards)
                        CardListsSection(header: "Upcoming", cards: filteredCards)
                        CardListsSection(header: "Archive", cards: filteredCards)
                        CardListsSection(header: "Deleted", footer: "Cards will be deleted after 30 days", cards: filteredCards)


                        
                

                    }
                    .navigationTitle(folderManager.selectedFolder.name)
                    .listStyle(.inset)
                    .listRowSeparator(.hidden)
                    
                

            
            
        } detail: {
            NavigationStack(path: $stackPath) {
                if let selectedCard = cardManager.selectedCard {
                    // Show card details if a card is selected
                    Text(selectedCard.content)
                    Text("Folder: \(selectedCard.folder?.name ?? "None")")
                    // Optionally, you could use a dedicated view like SelectedCardView(...)
                } else {
                    // No card is selected; display folder details.
                    switch folderManager.selectedFolder {
                    case .allFolders:
                        // Show a general view (e.g., a queue or list of all cards)
                        VStack {
                            if filteredCards.count > 0 {
                                QueueView()
                            } else {
                                Text("No cards")
                            }
                        }
                    case .folder(let folder):
                        // Show folder-specific details.
                        FolderDetailView(folder: folder)
                    }
                }
            }
        }
        .toolbar {
            mainToolbar()
        }
        .sheet(isPresented: $showNewFolderInput) {
            NewFolderView()
                .presentationDetents([.medium])
        }
        .onChange(of: cardManager.selectedCard) {
            Task { @MainActor in
                if let selectedCard = cardManager.selectedCard{
                    stackPath.append(.card(selectedCard))
                    
                    print("Current stackPath:")
                    for item in stackPath {
                        switch item {
                        case .card(let card):
                            print("Card -> ID: \(card.id), Content: \(card.content)")
                        case .folder(let folder):
                            print("Folder -> ID: \(folder.id), Name: \(folder.name)")
                        }
                    }
                }
                try? cardManager.cleanupEmptyCards()
            }
        }
        .onChange(of: folderManager.selectedFolder) { _, newFolder in
            Task { @MainActor in
                if case .folder(let folder) = newFolder {
                    stackPath.append(.folder(folder))
                }
            }
        }
    }
    
    private func deleteItems(offsets: IndexSet) {
        withAnimation {
            do {
                let cardsToDelete = offsets.map { filteredCards[$0] }
                try cardManager.deleteCards(cardsToDelete)
            } catch {
                print("Failed to delete items: \(error)")
            }
        }
    }
}

#Preview {
    ContentView()
        .applyPreviewData()
}



extension ContentView {
    // Compute filtered cards by choosing the correct source based on folder selection.
    private var filteredCards: [PlainCard] {
        let cards: [PlainCard] = {
            switch folderManager.selectedFolder {
            case .allFolders:
                return allCards
            case .folder(let folder):
                return folder.unwrappedCards
            }
        }()
        
        // Filter the cards based on tag selections.
        let selectedTagIDs = tagManager.tagSelectionStates.filter { $0.value == .selected }.map { $0.key }
        let deselectedTagIDs = tagManager.tagSelectionStates.filter { $0.value == .deselected }.map { $0.key }
        
        let filtered = cards.filter { card in
            let cardTagIDs = card.tags?.compactMap { $0.id } ?? []
            // Card must contain every selected tag.
            for id in selectedTagIDs {
                if !cardTagIDs.contains(id) {
                    return false
                }
            }
            // Card must not contain any deselected tag.
            for id in deselectedTagIDs {
                if cardTagIDs.contains(id) {
                    return false
                }
            }
            return true
        }
        
        return filtered.sorted { $0.content < $1.content }
    }
}

extension ContentView {
    
    @ViewBuilder
    private func FoldersAndTagsList() -> some View {
        //List(selection: $folderManager.selectedFolder){
        List(){
            Section(header: Text("Folders")) {
                FoldersList()
            }
            
            Section(header: Text("Tags")) {
                TagsSection()
                
            }
            
            
        }
    }
}

extension ContentView {
    @ViewBuilder
    private func FoldersList() -> some View {
        Button(action: {
            folderManager.selectedFolder = .allFolders
        }) {
            Text(FolderSelection.allFolders.name)
        }
        
        ForEach(folders.sorted { $0.name < $1.name }) { folder in
            Button(action: {
                folderManager.selectedFolder = .folder(folder)
            }) {
                Text(folder.name)
            }
            
            
            .folderContextMenuAndSwipeActions(for: folder)
        }
       
    }
    
    private func deleteFolder(_ folder: Folder) {
        DispatchQueue.main.async {
            folderManager.context.delete(folder)
            if case .folder(let selectedFolder) = folderManager.selectedFolder,
               selectedFolder.id == folder.id {
                folderManager.selectedFolder = .allFolders
            }
        }
    }
    
    @ToolbarContentBuilder
    private func mainToolbar() -> some ToolbarContent {
#if os(iOS)
        if UIDevice.current.userInterfaceIdiom == .phone {
            ToolbarItemGroup(placement: .bottomBar) {
                if cardManager.selectedCard == nil {
                    Button {
                        showNewFolderInput.toggle()
                    } label: {
                        Image(systemName: "folder.badge.plus")
                    }
                    Spacer()
                    Button {
                        DispatchQueue.main.async {
                            do {
                                try cardManager.addCard(with: "")
                            } catch {
                                print("Could not create new card")
                            }
                        }
                    } label: {
                        Image(systemName: "square.and.pencil")
                    }
                } else {
                    Spacer()
                    Button {
                        DispatchQueue.main.async {
                            do {
                                try cardManager.addCard(with: "")
                            } catch {
                                print("Could not create new card")
                            }
                        }
                    } label: {
                        Image(systemName: "square.and.pencil")
                    }
                }
            }
        } else { // iPad/macOS (non-phone)
            ToolbarItemGroup(placement: .bottomBar) {
                Button {
                    showNewFolderInput.toggle()
                } label: {
                    HStack {
                        Image(systemName: "folder.badge.plus")
                        Text("New Folder")
                    }
                }
                Spacer()
            }
            
            if cardManager.selectedCard != nil {
                ToolbarItemGroup(placement: .topBarLeading) {
                    Button {
                        cardManager.selectedCard = nil
                    } label: {
                        Image(systemName: "chevron.left")
                    }
                }
            }
            
            ToolbarItemGroup(placement: .topBarTrailing) {
                Button {
                    DispatchQueue.main.async {
                        do {
                            try cardManager.addCard(with: "")
                        } catch {
                            print("Could not create new card")
                        }
                    }
                } label: {
                    Image(systemName: "square.and.pencil")
                }
            }
        }
#endif
        
        #if os(macOS)

        
        if cardManager.selectedCard != nil {
            ToolbarItemGroup(placement: .navigation) {
                Button {
                    cardManager.selectedCard = nil
                } label: {
                    Image(systemName: "chevron.left")
                }
            }
        }
        
        ToolbarItemGroup{
            Button {
                DispatchQueue.main.async {
                    do {
                        try cardManager.addCard(with: "")
                    } catch {
                        print("Could not create new card")
                    }
                }
            } label: {
                Image(systemName: "square.and.pencil")
            }
        }
        
        
        #endif
    }
}


struct FolderDetailView: View {
    let folder: Folder
    
    var body: some View {
        VStack(alignment: .leading) {
            Text("Folder: \(folder.name)")
                .font(.title)
            // Optionally list the cards in the folder:
            List {
                ForEach(folder.unwrappedCards) { card in
                    Text(card.content)
                }
            }
        }
        .padding()
    }
}



//
//#if os(iOS)
//                if UIDevice.current.userInterfaceIdiom != .phone {
//                    if cardManager.selectedCard != nil {
//
//
//                        ToolbarItemGroup(placement: .topBarLeading) {
//                            Button {
//                                cardManager.selectedCard = nil
//                            } label: {
//                                Image(systemName: "chevron.left")
//                            }
//                        }
//                    }
//                    ToolbarItemGroup(placement: .topBarTrailing) {
//                        Button {
//                            DispatchQueue.main.async {
//                                cardManager.addCard()
//                            }
//                        } label: {
//                            Image(systemName: "square.and.pencil")
//                        }
//                    }
//
//                } else {
//                    ToolbarItemGroup(placement: .bottomBar) {
//
//                        if folderManager.selectedFolder == nil && cardManager.selectedCard == nil {
//                            Button {
//                                showNewFolderInput.toggle()
//                            } label: {
//                                Image(systemName: "folder.badge.plus")
//                            }
//                            Spacer()
//                            Button {
//                                DispatchQueue.main.async {
//                                    cardManager.addCard()
//                                }
//                            } label: {
//                                Image(systemName: "square.and.pencil")
//                            }
//                        } else if folderManager.selectedFolder != nil && cardManager.selectedCard == nil {
//                            if let selection = folderManager.selectedFolder {
//                                switch selection {
//                                case .allCards:
//                                    Spacer()
//                                    Text(allCards.count.description)
//                                    Spacer()
//                                    Button {
//                                        DispatchQueue.main.async {
//                                            cardManager.addCard()
//                                        }
//                                    } label: {
//                                        Image(systemName: "square.and.pencil")
//                                    }
//                                case .folder(let folder):
//                                    Spacer()
//                                    Text(folder.unwrappedCards.count.description)
//                                    Spacer()
//                                    Button {
//                                        DispatchQueue.main.async {
//                                            cardManager.addCard()
//                                        }
//                                    } label: {
//                                        Image(systemName: "square.and.pencil")
//                                    }
//                                }
//                            }
//                        }
//
//                    }
//                }
//#endif
