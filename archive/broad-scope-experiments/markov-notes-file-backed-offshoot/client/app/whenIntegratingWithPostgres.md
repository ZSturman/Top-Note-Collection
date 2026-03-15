CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    title TEXT,
    content TEXT,
    -- other fields
);

CREATE TABLE note_cards (
    id SERIAL PRIMARY KEY,
    title TEXT,
    content TEXT,
    -- other fields
);

CREATE TABLE note_note_card (
    note_id INTEGER REFERENCES notes(id) ON DELETE CASCADE,
    note_card_id INTEGER REFERENCES note_cards(id) ON DELETE CASCADE,
    PRIMARY KEY (note_id, note_card_id)
);
 

 -- Deleting a note
DELETE FROM notes WHERE id = YOUR_NOTE_ID;

-- Deleting a note card
DELETE FROM note_cards WHERE id = YOUR_NOTE_CARD_ID;




CREATE OR REPLACE PROCEDURE delete_note (IN note_id INTEGER)
LANGUAGE plpgsql
AS $$
BEGIN
    -- Assuming custom logic here, like updating specific counters or related entities
    -- Example: Update a counter or related entities before deletion
    UPDATE note_cards SET count = count - 1 WHERE id IN (SELECT note_card_id FROM note_note_card WHERE note_id = note_id);
    
    -- Delete the note; related entries in note_note_card will be deleted automatically
    DELETE FROM notes WHERE id = note_id;
END;
$$;
