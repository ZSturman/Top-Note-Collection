import SwiftUI
import SwiftData

struct QueueListView: View {
    @Environment(\.modelContext) private var modelContext
    @Query private var queueItems: [QueueItem]

    var body: some View {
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
    }

    private func skipItem(_ item: QueueItem) {
        item.skipCount += 1
        if let seeAgainInMinutes = item.whenToSeeAgain {
            // Calculate new "whenToSeeAgain" based on current date and existing interval
            let additionalMinutes = seeAgainInMinutes
            let totalMinutes = seeAgainInMinutes + additionalMinutes
            item.whenToSeeAgain = totalMinutes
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
}
