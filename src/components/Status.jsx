import React from "react";

export function Spinner() {
    return (
        <div class="d-flex justify-content-center">
            <div class="spinner-border text-dark" role="status">
                <span class="visually-hidden">Loading</span>
            </div>
        </div>
    )
}

export function ErrorMessage({ message }) {
    return <p className="text-danger text-center">{message}</p>
}