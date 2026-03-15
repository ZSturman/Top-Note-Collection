# Data
## NoteCard 
- Base item
- has simple title and small amount of text. Can be a list of items or a paragraph. 
- Don't let a single note card get too long
``` json
{
    "id":"abc123",
    "title":"NoteCard Title",
    "content":"Body of the NoteCard",
    "dateCreated": 000000,
    "dateUpdated": 000000,
    "associatedNotes":[],
    "associatedProjects":[]
}
```

## NoteCards
- NoteCard[]
- Placed in the back and cycled through. 
- The top 3 note cards are shown in window.
- Actions are: 
    - placed in a Note 
    - Place on the BulletinBoard
    - removed
    - edited 
    - Skipped (put to the back of the stack) 
- Once a note is moved the option "Keep in note cards pile?" is offered. If no, then the note is taken out of circulation. 


## BulletinBoard
- Meant for the most important items. 
- Drag and drop note cards here so they can be seen.

``` json
{
    "id":"abc123",
    "title":"NoteCard Title",
    "noteCards": [],
    "dateUpdated": 000000,
}
```

## Note
- NoteCard[] (ordered)
- Title
- The notecards title can be changed here in the context. That title is added to the "titles[]" of NoteCard.
- Actions are: 
    - placed in Drawer
    - Placed in project folder
    - removed
    - edited 

## Drawer
- Note[]
- Label 
    - Like Pipeline or CheatSheets or Revisit or Archive

## FileCabinet
- Drawer[]

## ProjectQueue
- Note[]
- CoverPage
- No SDD
- Projects are required to have a cover page to be considered a project.
- To be moved from the ProjectQueue they need to have dates attached. 
- Project Queue is treated like teh NoteCards where they are cycled through forcing you to skip or commit. The only difference is this has a skip counter reminding you of how many times you've skipped. As well as dates.
- "Too many projects are started and never revisited. Add an SDD to be removed from the ProjectQueue."

## Project
- Note[]
- CoverPage
- SDD

## Calendar
- Project[]


## SDD
``` json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Software Development Document",
  "type": "object",
  "required": ["Goals", "KeyFeatures", "Wireframes", "UserStories"],
  "properties": {
    "Goals": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["goalId", "description"],
        "properties": {
          "goalId": {
            "type": "string"
          },
          "description": {
            "type": "string"
          }
        }
      }
    },
    "KeyFeatures": {
      "type": "object",
      "required": ["MustHaves", "GoodToHave", "FutureConsiderations"],
      "properties": {
        "MustHaves": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "GoodToHave": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "FutureConsiderations": {
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      }
    },
    "Wireframes": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["wireframeId", "description", "imageURL"],
        "properties": {
          "wireframeId": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "imageURL": {
            "type": "string",
            "format": "uri"
          }
        }
      }
    },
    "UserStories": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["storyId", "asA", "iWant", "soThat"],
        "properties": {
          "storyId": {
            "type": "string"
          },
          "asA": {
            "type": "string"
          },
          "iWant": {
            "type": "string"
          },
          "soThat": {
            "type": "string"
          }
        }
      }
    },
    "AdditionalSections": {
      "type": "object",
      "patternProperties": {
        "^[a-zA-Z0-9 ]+$": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["sectionId", "content"],
            "properties": {
              "sectionId": {
                "type": "string"
              },
              "content": {
                "type": "string"
              }
            }
          }
        }
      },
      "additionalProperties": false
    }
  }
}
```





_Possible struct_

``` json
arrayOfNotes = [
    {
        "title": "",
        "counters": {
            "skip":0,
            "studied":0,
        },
        "priority": 0,
        "tags": {
            "mainCategories":[""],
            "verbs":["toWrite", "toStudy", "toReference", ""],
            "actions":[""],
            "connectedProjects":[""],
            "connectedNotes":[""],
        },
        "metaData":{
            "dateCreated":"",
            "dateUpdated":""
        }
    }
]
```