import SwiftUI
import SwiftData

struct SavedItemsView: View {
    @Environment(\.modelContext) private var modelContext
    @Query private var queueItems: [QueueItem]

    var body: some View {
        List {
            ForEach(queueItems) { item in
                NavigationLink(value: item.text) {
                    VStack(alignment: .leading) {
                        Text(item.text)
                            .font(.headline)
                        Text("Priority: \(item.priority)")
                            .font(.subheadline)
                        Text("See Again In: \(item.whenToSeeAgain ?? 0) minutes")
                            .font(.caption)
                    }
                }
            }
            .onDelete(perform: deleteItems)
        }
        .navigationTitle("Saved Items")
        .toolbar {
            ToolbarItem(placement: .navigationBarTrailing) {
                EditButton()
            }
        }
        .navigationDestination(for: String.self) { title in
            Text("Detail for \(title)")
        }
    }

    private func deleteItems(offsets: IndexSet) {
        withAnimation {
            for index in offsets {
                modelContext.delete(queueItems[index])
            }
            saveContext()
        }
    }

    private func saveContext() {
        do {
            try modelContext.save()
        } catch {
            print("Failed to save context: \(error)")
        }
    }
}

#Preview {
    SavedItemsView()
        .modelContainer(for: QueueItem.self, inMemory: true)
}
