import SwiftUI
import SwiftData

struct ContentView: View {
    @Environment(\.modelContext) private var modelContext
    @Query private var queueItems: [QueueItem]
    
    @State private var showPriorityAlert = false
    @State var defaultPriority: Int?
    @State private var title = ""
    @State private var content = ""
    @State private var priority: Int = 0
    @State private var showSettingsSheet = false
    @State private var selectedNumber: Int = 1
    @State private var selectedUnit: String = "Hours"
    @State private var path = NavigationPath()
    @State private var newItemText: String = ""
    @State private var newItemSeeAgainIn: TimeInterval?
    
    var body: some View {
        NavigationStack(path: $path) {
            VStack {
                TextField("Enter Title", text: $title)
                    .textFieldStyle(RoundedBorderTextFieldStyle())
                    .padding(.horizontal)
                    .padding(.top)
                
                TextField("Enter Content", text: $content)
                    .textFieldStyle(RoundedBorderTextFieldStyle())
                    .padding(.horizontal)
                
                Button("Done") {
                    checkAndSetDefaultPriority()
                    addItem()
                    path.append("savedItems")
                }
                .buttonStyle(.borderedProminent)
                .padding(.top)
                
                Spacer()
                
                List {
                    ForEach(queueItems) { item in
                        HStack {
                            Text(item.text)
                            Spacer()
                            Button(action: { skipItem(item) }) {
                                Text("Skip")
                            }
                            .buttonStyle(.bordered)
                            
                            Button(action: { archiveItem(item) }) {
                                Text("Archive")
                            }
                            .buttonStyle(.bordered)
                            
                            Button(action: { deleteItem(item) }) {
                                Text("Delete")
                            }
                            .buttonStyle(.bordered)
                        }
                    }
                }
                .navigationTitle("Queue")
                .toolbar {
                    ToolbarItem(placement: .navigationBarLeading) {
                        Button(action: {
                            path.append("savedItems")
                        }) {
                            Label("Items", systemImage: "list.bullet")
                        }
                    }
                    
                    ToolbarItem(placement: .navigationBarTrailing) {
                        Button(action: { showSettingsSheet.toggle() }) {
                            Image(systemName: "gearshape")
                        }
                    }
                }
                .sheet(isPresented: $showSettingsSheet) {
                    settingsSheet
                }
                .navigationDestination(for: String.self) { value in
                    if value == "savedItems" {
                        SavedItemsView()
                    }
                }
            }
        }
    }
    
    private var settingsSheet: some View {
        NavigationStack {
            Form {
                Section(header: Text("Priority")) {
                    Picker("Select Priority", selection: $priority) {
                        Text("None").tag(0)
                        Text("Low").tag(1)
                        Text("Medium").tag(2)
                        Text("High").tag(3)
                    }
                    .pickerStyle(SegmentedPickerStyle())
                }
                
                Section(header: Text("When to See Again")) {
                    Picker("Number", selection: $selectedNumber) {
                        ForEach(1...12, id: \.self) { value in
                            Text("\(value)").tag(value)
                        }
                    }
                    .pickerStyle(WheelPickerStyle())
                    
                    Picker("Unit", selection: $selectedUnit) {
                        ForEach(["Hours", "Days", "Weeks", "Months"], id: \.self) {
                            Text($0)
                        }
                    }
                    .pickerStyle(WheelPickerStyle())
                }
            }
            .navigationTitle("Settings")
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Done") {
                        showSettingsSheet = false
                    }
                }
            }
        }
    }

    // Actions

    private func addItem() {
        withAnimation {
            let newItem = QueueItem(
                text: title,
                whenToSeeAgain: convertTimePeriodToMinutes(number: selectedNumber, unit: selectedUnit),
                priority: priority
            )
            modelContext.insert(newItem)
        }
    }
    
    private func skipItem(_ item: QueueItem) {
        item.skipCount += 1
        if let seeAgainIn = item.whenToSeeAgain {
            item.whenToSeeAgain = seeAgainIn
        }
        saveContext()
    }

    private func archiveItem(_ item: QueueItem) {
        item.isArchived = true
        saveContext()
    }

    private func deleteItem(_ item: QueueItem) {
        modelContext.delete(item)
        saveContext()
    }

    private func saveContext() {
        do {
            try modelContext.save()
        } catch {
            print("Failed to save context: \(error)")
        }
    }
    
    private func convertTimePeriodToMinutes(number: Int, unit: String) -> Int {
        switch unit {
        case "Hours": return number * 60
        case "Days": return number * 1440
        case "Weeks": return number * 10080
        case "Months": return number * 43200
        default: return 0
        }
    }

    func checkAndSetDefaultPriority() {
        if UserDefaults.standard.string(forKey: "defaultPriority") == nil {
            showPriorityAlert = true
        } else {
            print("Default priority is already set.")
        }
    }
}

struct ContentView_Previews: PreviewProvider {
    static var previews: some View {
        ContentView()
    }
}






//
//
//struct ContentViewOld: View {
//    @Environment(\.modelContext) private var modelContext
//    @Query private var items: [Item]
//    @State private var showPriorityAlert = false
//    @State var defaultPriority: Int?
//    @State private var title = ""
//    @State private var content = ""
//    @State var priority: Priority?
//    @State private var showSettingsSheet = false
//    @State private var selectedNumber: Int = 1
//    @State private var selectedUnit: String = "Hours"
//    @State private var path = NavigationPath()
//    
//    var body: some View {
//        NavigationStack(path: $path) {
//            VStack {
//                TextField("Enter Title", text: $title)
//                    .textFieldStyle(RoundedBorderTextFieldStyle())
//                    .padding(.horizontal)
//                    .padding(.top)
//                
//                TextField("Enter Content", text: $content)
//                    .textFieldStyle(RoundedBorderTextFieldStyle())
//                    .padding(.horizontal)
//                
//                Button("Done") {
//                    checkAndSetDefaultPriority()
//                    addItem()
//                    path.append("savedItems")
//                }
//                .buttonStyle(.borderedProminent)
//                .padding(.top)
//                
//                Spacer()
//            }
//            .toolbar {
//                ToolbarItem(placement: .navigationBarLeading) {
//                    Button(action: {
//                        path.append("savedItems")
//                    }) {
//                        Label("Items", systemImage: "list.bullet")
//                    }
//                }
//                
//                ToolbarItem(placement: .navigationBarTrailing) {
//                    Button(action: {
//                        showSettingsSheet.toggle()
//                    }) {
//                        Image(systemName: "gearshape")
//                    }
//                }
//            }
//            .sheet(isPresented: $showSettingsSheet) {
//                settingsSheet
//            }
//            .navigationDestination(for: String.self) { value in
//                if value == "savedItems" {
//                    SavedItemsView()
//                }
//            }
//            .navigationTitle("New Item")
//        }
//    }
//    
//    private var settingsSheet: some View {
//        NavigationStack {
//            Form {
//                Section(header: Text("Priority")) {
//                    Picker("Select Priority", selection: $priority) {
//                        ForEach(Priority.allCases, id: \.self) { value in
//                            Text(value.rawValue).tag(value as Priority?)
//                        }
//                    }
//                    .pickerStyle(SegmentedPickerStyle())
//                }
//                
//                Section(header: Text("When to See Again")) {
//                    Picker("Number", selection: $selectedNumber) {
//                        ForEach(1...12, id: \.self) { value in
//                            Text("\(value)").tag(value)
//                        }
//                    }
//                    .pickerStyle(WheelPickerStyle())
//                    
//                    Picker("Unit", selection: $selectedUnit) {
//                        ForEach(["Hours", "Days", "Weeks", "Months"], id: \.self) {
//                            Text($0)
//                        }
//                    }
//                    .pickerStyle(WheelPickerStyle())
//                }
//            }
//            .navigationTitle("Settings")
//            .toolbar {
//                ToolbarItem(placement: .navigationBarTrailing) {
//                    Button("Done") {
//                        showSettingsSheet = false
//                    }
//                }
//            }
//        }
//    }
//
//    
//    private func addItem() {
//        withAnimation {
//            let newItem = Item(
//                title: title,
//                content: content,
//                priority: priority ?? getDefaultPriority(),
//                whenToSeeAgain: convertTimePeriodToMinutes(number: selectedNumber, unit: selectedUnit)
//            )
//            modelContext.insert(newItem)
//        }
//    }
//    
//    private func getDefaultPriority() -> Priority {
//        switch UserDefaults.standard.integer(forKey: "defaultPriority") {
//        case 1:
//            return .low
//        case 2:
//            return .medium
//        case 3:
//            return .high
//        default:
//            return .none
//        }
//    }
//
//    
//    private func convertTimePeriodToMinutes(number: Int, unit: String) -> Int {
//        switch unit {
//        case "Hours": return number * 60
//        case "Days": return number * 1440
//        case "Weeks": return number * 10080
//        case "Months": return number * 43200
//        default: return 0
//        }
//    }
//
//    func checkAndSetDefaultPriority() {
//        if UserDefaults.standard.string(forKey: "defaultPriority") == nil {
//            showPriorityAlert = true
//        } else {
//            print("Default priority is already set.")
//        }
//    }
//
//    func saveDefaultPriority() {
//        if let priorityValue = defaultPriority {
//            UserDefaults.standard.set(priorityValue, forKey: "defaultPriority")
//        }
//        showPriorityAlert = false
//    }
//}
//#Preview {
//    ContentView(
//        .modelContainer(for: Item.self, inMemory: true)
//}
