import SwiftUI
import SwiftData

struct NewItemView: View {
    @Environment(\.dismiss) private var dismiss
    @Environment(\.modelContext) private var modelContext
    @State private var text: String = ""
    @State private var seeAgainIn: TimeInterval?
    @State private var priority: Int = 0

    var body: some View {
        Form {
            Section(header: Text("New Item")) {
                TextField("Enter text", text: $text)
                
                Picker("Priority", selection: $priority) {
                    Text("None").tag(0)
                    Text("Low").tag(1)
                    Text("Medium").tag(2)
                    Text("High").tag(3)
                }
                
                DatePicker("See Again", selection: Binding(
                    get: { seeAgainIn.map { Date().addingTimeInterval($0) } ?? Date() },
                    set: { newDate in seeAgainIn = newDate.timeIntervalSinceNow }
                ))
                .datePickerStyle(.graphical)
            }
            
            Button("Save") {
                addItem(text: text, seeAgainIn: seeAgainIn, priority: priority)
                dismiss()
            }
            .disabled(text.isEmpty)
        }
    }

    private func addItem(text: String, seeAgainIn: TimeInterval?, priority: Int) {
        let minutesToSeeAgain = seeAgainIn.map { Int($0 / 60) } ?? 0
        let newItem = QueueItem(text: text, whenToSeeAgain: minutesToSeeAgain, priority: priority )
        modelContext.insert(newItem)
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

struct NewItemView_Previews: PreviewProvider {
    static var previews: some View {
        NewItemView()
    }
}
