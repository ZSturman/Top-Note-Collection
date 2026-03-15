import WidgetKit
import SwiftUI
import SwiftData

struct Provider: TimelineProvider {
    
    func placeholder(in context: Context) -> SimpleEntry {
        SimpleEntry(date: .now, queueItems: [])
    }

    func getSnapshot(in context: Context, completion: @escaping (SimpleEntry) -> ()) {
        let entry = SimpleEntry(date: .now, queueItems: fetchQueueItems())
        completion(entry)
    }
    
    func getTimeline(in context: Context, completion: @escaping (Timeline<SimpleEntry>) ->()) {
        var entries: [SimpleEntry] = []
        
        let currentDate = Date()
        let queueItems = fetchQueueItems()
        for hoursOffset in 0..<24 {
            let date = currentDate.addingTimeInterval(Double(hoursOffset) * 60 * 60)
            let entry = SimpleEntry(date: date, queueItems: queueItems)
            entries.append(entry)
        }
        
        let timeline = Timeline(entries: entries, policy: .atEnd)
        completion(timeline)
    }
    
    private func fetchQueueItems() -> [QueueItem] {
        // Fetch the QueueItem data from your model context here.
        // For simplicity, I'm returning an empty array. Replace this with your actual data fetching logic.
        return []
    }
}

struct SimpleEntry: TimelineEntry {
    let date: Date
    let queueItems: [QueueItem]
}

struct QueueWidgetEntryView: View {
    var entry: Provider.Entry

    var body: some View {
        VStack {
            ForEach(entry.queueItems.prefix(3)) { item in
                VStack(alignment: .leading) {
                    Text(item.text)
                        .font(.headline)
                        .minimumScaleFactor(0.5)
                    Text("Priority: \(item.priority)")
                        .font(.subheadline)
                        .minimumScaleFactor(0.5)
                    Text("See Again: \(String(describing: item.whenToSeeAgain))")
                        .font(.caption)
                        .minimumScaleFactor(0.5)
                }
                Spacer()
            }
        }
        .padding()
    }
}

struct QueueWidget: Widget {
    let kind: String = "QueueWidget"
    
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            QueueWidgetEntryView(entry: entry)
                .containerBackground(.fill.tertiary, for: .widget)
                .modelContainer(for: QueueItem.self)
        }
        .configurationDisplayName("Queue")
        .description("A widget that displays a list of queue items.")
    }
}

#Preview(as: .systemMedium) {
    QueueWidget()
} timeline: {
    SimpleEntry(date: .now, queueItems: [QueueItem(text: "Sample Item", whenToSeeAgain: 0, priority: 1)])
}
