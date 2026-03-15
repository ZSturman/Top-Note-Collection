
const noteCardValidationJSON = {
    id: {
        required: true,
        type: 'string'
    },
    content: {
        required: true,
        type: 'string'
    }
}

type FlashMessageErrors = {
    field: string,
    message: string
}

const transformJSON = {
    id: {
        type: 'string',
        transform: (value: string) => value
    },
    content: {
        type: 'string',
        transform: (value: string) => value
    }
}

type NoteCardInputType = {
    id: string,
    content: string
}

type NoteCardTransformedType = {
    id: string,
    content: string
}

const NoteCardController = (noteCardData: {id: string, content: string}, connected: boolean, allowed: boolean) => {

    const checkValidation = (data: any, validationJSON: any): FlashMessageErrors[] => {
        const errors: FlashMessageErrors[] = []

        for (const field in validationJSON) {
            if (validationJSON[field].required && !data[field]) {
                errors.push({
                    field,
                    message: `${field} is required`
                })
            }

            if (validationJSON[field].type && typeof data[field] !== validationJSON[field].type) {
                errors.push({
                    field,
                    message: `${field} must be of type ${validationJSON[field].type}`
                })
            }
        }

        return errors
    }

    if (!connected || !allowed) {
        return {
            status: 403,
            message: 'Forbidden'
        }
    }
    
    const validationErrors = checkValidation(noteCardData, noteCardValidationJSON)     
    
    if (validationErrors.length > 0) {
        return {
            status: 400,
            message: 'Bad Request',
            errors: validationErrors
        }
    }

    const transformData = (data: NoteCardInputType, transformJSON: any) => {
        const transformedData: any = {}
        const errors: FlashMessageErrors[] = []

        for (const field in transformJSON) {
            if (transformJSON[field].type && typeof data[field] !== transformJSON[field].type) {
                errors.push({
                    field,
                    message: `${field} must be of type ${transformJSON[field].type}`
                })
            }

            if (transformJSON[field].transform) {
                transformedData[field] = transformJSON[field].transform(data[field])
            } else {
                transformedData[field] = data[field]
            }
        }

        return {
            errors,
            transformedData
        }
    }

    const {errors, transformedData} = transformData(noteCardData, transformJSON)

    if (errors.length > 0) {
        return {
            status: 400,
            message: 'Bad Request',
            errors
        }
    }

    const saveNoteCardToDatabase = (data: NoteCardTransformedType) => {
        const errors: FlashMessageErrors[] = []

        if (data.id === '123') {
            errors.push({
                field: 'id',
                message: 'id must be unique'
            })
        }

        return errors
    }



    const saveErrors = saveNoteCardToDatabase(transformedData)

    if (saveErrors.length > 0) {
        return {
            status: 409,
            message: 'Conflict',
            errors: saveErrors
        }
    }

    return {
        status: 200,
        message: 'OK'
    }


}




/* 

The observer pattern involves two main components:

Subject (Observable): The entity whose state changes, it maintains a list of observers and notifies them of state changes usually by calling one of their methods. It provides an interface to attach and detach observer objects.

Observer: The entity that wishes to be notified about changes in the subject's state. Observers register themselves with a subject to receive updates.

Here's a simple implementation of the observer pattern in Python:




class Observable:
    def __init__(self):
        self._observers = []

    def register_observer(self, observer):
        self._observers.append(observer)

    def unregister_observer(self, observer):
        self._observers.remove(observer)

    def notify_observers(self, message):
        for observer in self._observers:
            observer.notify(self, message)

class Observer:
    def notify(self, observable, message):
        pass  # This method should be implemented by concrete observers

# Example usage
class ConcreteObserver(Observer):
    def notify(self, observable, message):
        print(f"Received message '{message}' from {observable}")

# Create Observable
observable = Observable()

# Create and register an observer
observer = ConcreteObserver()
observable.register_observer(observer)

# Notify observers
observable.notify_observers("Hello, Observers!")



*/