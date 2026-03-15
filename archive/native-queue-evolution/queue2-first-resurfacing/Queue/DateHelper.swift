//
//  DateHelper.swift
//  Queue
//
//  Created by Zachary Sturman on 8/26/24.
//

import Foundation

struct DateHelper {
    static func add(interval: TimeInterval, to date: Date = Date()) -> Date {
        return date.addingTimeInterval(interval)
    }
}
