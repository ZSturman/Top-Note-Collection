//
//  TopNote_Widget.swift
//  TopNote Widget
//
//  Created by Zachary Sturman on 10/21/24.
//

import WidgetKit
import SwiftUI
import SwiftData
import AppIntents

struct Provider: @preconcurrency TimelineProvider {
    
    @MainActor func placeholder(in context: Context) -> SimpleEntry {
        SimpleEntry(date: Date(), queuedNotes: getQueuedNotes())
    }
    
    @MainActor func getSnapshot(in context: Context, completion: @escaping (SimpleEntry) -> ()) {
        let entry = SimpleEntry(date: Date(), queuedNotes: getQueuedNotes())
        completion(entry)
    }
    
    @MainActor
    private func getQueuedNotes() -> [Note] {
        guard let modelContainer = try? ModelContainer(for: Note.self) else {
            return []
        }
        
        let descriptor = FetchDescriptor<Note>(
            predicate: #Predicate {$0.inQueue && $0.archivedAt == nil && $0.deletedAt == nil },
            sortBy: [
                .init(\.addedToQueueAt)
            ]
        )
        
        let queuedNotes = try? modelContainer.mainContext.fetch(descriptor)
        return queuedNotes ?? []
    }
    
    @MainActor
    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> ())  {
        let timeline = Timeline(entries: [SimpleEntry(date: .now, queuedNotes: getQueuedNotes())], policy: .after(.now.advanced(by: 60 * 5)))
        completion(timeline)
    }
    
    
}






struct SimpleEntry: TimelineEntry {
    let date: Date
    let queuedNotes: [Note]
}

struct TopNote_WidgetEntryView : View {
    var entry: Provider.Entry
    
    @Query private var inQueueAndIdle: [Note]
    
    
    var body: some View {
        VStack {
            if (entry.queuedNotes.isEmpty) {
                Text("All caught up!")
            } else {
                Text(entry.queuedNotes.first!.content)
                Button(action: toggleInQueueAndUpdate) {
                    
                    HStack {
                        Image(systemName: entry.queuedNotes.first!.inQueue ? "checkmark.circle.fill" : "checkmark.circle")
                        
                    }
                }
            }
            
            
            if (inQueueAndIdle.isEmpty) {
                Text("All caught up!")
            } else {
                Text(inQueueAndIdle.first!.content)
                
                HStack {
                    Image(systemName: inQueueAndIdle.first!.inQueue ? "checkmark.circle.fill" : "checkmark.circle")
                    
                }
            }
        }
        .buttonStyle(.borderedProminent)
        
    }
    
    @MainActor
    private func toggleInQueueAndUpdate() {
        inQueueAndIdle.first!.toggleInQueue()
        WidgetCenter.shared.reloadAllTimelines()
    }
}

struct TopNote_Widget: Widget {
    let kind: String = "TopNote_Widget"
    
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            TopNote_WidgetEntryView(entry: entry)
                .containerBackground(.fill.tertiary, for: .widget)
                .modelContainer(for: [Note.self])
        }
        .configurationDisplayName("TopNote Widget")
        
        .description("A widget that displays the user's favorite emoji.")
    }
    
    
}



#Preview(as: .systemSmall) {
    TopNote_Widget()
} timeline: {
    SimpleEntry(date: .now, queuedNotes: [])
    SimpleEntry(date: .now, queuedNotes: [])
}
