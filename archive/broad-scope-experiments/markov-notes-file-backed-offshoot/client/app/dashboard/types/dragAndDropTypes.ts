export type DragAndDropType = {
    section: "noteCards" | "notes" | "noteBooks" | "projects",
    id: string
  };
  
  // Define a union type for DraggingType to handle both active and inactive states
  export type DraggingType = {
    active: true,
    dragging: DragAndDropType,
  } | {
    active: false,
    dragging: null,
  };
  
  export type DroppingType = {
    active: true,
    dropping: DragAndDropType,
  } | {
    active: false,
    dropping: null,
  };