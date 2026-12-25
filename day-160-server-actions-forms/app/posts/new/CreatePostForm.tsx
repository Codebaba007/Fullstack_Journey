"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createPost, CreatePostState } from "../actions";
import styles from "./form.module.css";

const initialState: CreatePostState = {
  success: false,
  message: "",
  postId: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Create Post"}
    </button>
  );
}

export default function CreatePostForm() {
  const [state, formAction] = useActionState(
    createPost,
    initialState
  );

  return (
    <form action={formAction} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="title">Post Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Enter your post title"
          minLength={3}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="body">Post Content</label>
        <textarea
          id="body"
          name="body"
          placeholder="Write something..."
          rows={7}
          minLength={10}
          required
        />
      </div>

      <SubmitButton />

      {state.message && (
        <div
          className={
            state.success ? styles.success : styles.error
          }
          role="status"
        >
          <p>{state.message}</p>

          {state.success && (
            <p>Server returned Post ID: {state.postId}</p>
          )}
        </div>
      )}
    </form>
  );
}