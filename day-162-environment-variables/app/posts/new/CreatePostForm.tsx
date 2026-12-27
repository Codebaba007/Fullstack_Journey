"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createPost, type CreatePostState } from "../actions";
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
          maxLength={100}
          aria-invalid={!!state.errors?.title}
          aria-describedby="title-error"
          className={state.errors?.title ? styles.inputError : ""}
          required
        />

        {state.errors?.title && (
          <span id="title-error" className={styles.fieldError}>
            {state.errors.title}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="body">Post Content</label>

        <textarea
          id="body"
          name="body"
          placeholder="Write something..."
          rows={7}
          maxLength={2000}
          aria-invalid={!!state.errors?.body}
          aria-describedby="body-error"
          className={state.errors?.body ? styles.inputError : ""}
          required
        />

        {state.errors?.body && (
          <span id="body-error" className={styles.fieldError}>
            {state.errors.body}
          </span>
        )}
      </div>

      <SubmitButton />

      {state.message && (
        <div
          className={
            state.success ? styles.success : styles.error
          }
          role={state.success ? "status" : "alert"}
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