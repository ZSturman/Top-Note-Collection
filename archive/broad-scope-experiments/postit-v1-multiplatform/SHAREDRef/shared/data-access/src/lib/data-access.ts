"use server"
import {TTag} from "@client/shared/api-interface"

const apiUrl = 'http://localhost:8000'


export async function fetchTags() {
    try {
      const response = await fetch(`${apiUrl}/tags`);
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const data = await response.json();
      console.log("DATA", data)
        return data;
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  }

  export async function fetchTag(id: string) {
    try {
      const response = await fetch(`${apiUrl}/tags/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch tag");
      }
      const data = await response.json();
        return data;
    } catch (error) {
      console.error("Error fetching tag:", error);
    }
  }


export async function addTag() {
    try {
        const response = await fetch(`${apiUrl}/tags`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: "New Tag" }),
        });
        if (!response.ok) {
            throw new Error("Failed to add tag");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error adding tag:", error);
    }
}

export async function deleteTag(id: string) {
    try {
        const response = await fetch(`${apiUrl}/tags/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (!response.ok) {
            throw new Error("Failed to delete tag");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error deleting tag:", error);
    }
}

export async function updateTag(tag: TTag) {
    try {
        const response = await fetch(`${apiUrl}/tags/${tag.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(tag),
        });
        if (!response.ok) {
            throw new Error("Failed to update tag");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error updating tag:", error);
    }
}

