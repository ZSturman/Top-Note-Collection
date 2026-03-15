# Markov Notes Organizer
## Goal
- To create a notes app that uses priorities to remind you of when to look at the note and uses a system of rewards and punishments to keep you organized.

## Key Features
### Must Haves:
Imagine a box full of note cards: 
- A stack like system when new notes get put in the back of the stack and the oldest note is at the front. When the note comes up you can either update it, meaning you do something with it like moving it to another note box or using it as a study tool. Or skip it and push it back to the back of the stack. Regardless, items put to the back of the stack will have a counter that goes up by one so you know how many times you've seen that note.

- If the box get's too full you should split the box up into multiple boxes arranged in categories like "math" or "coding" or "film-making". Even though they are separated you may still want certain notes to be connected with one another like "Create a scientific paper" you'd want to have the note handy for creating markdown files with Latex as well as a note on how to publish, plus the note(s) on the content of the paper. This is where tags come it. This allows for multiple dynamicly ordered boxes that can be put together to form one source of notes. 

### Good To have
- GUI that automatically shows the next stuff in the note.


## To Start 
- Create base functions to test independently 
    - List of notes with the parameters:
        - priority: 0, dateCreated: 0, title: "", body: "", counter: 0
    - Maybe using json-server, create the basic CRUD operations for this.
    - Have the notes cycle through and either move teh top note to the back with an updated counter or somwhere else. 
