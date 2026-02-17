import React from "react";

export default function Profile() {
  return (
    <div className="container mt-4 col-md-6">
      <h2>Profile</h2>

      <div className="card p-4 mt-3">
        <label>Name</label>
        <input className="form-control" value="John Doe" />

        <label className="mt-3">Email</label>
        <input className="form-control" value="john@example.com" />

        <button className="btn btn-primary mt-4">
          Update Profile
        </button>
      </div>
    </div>
  );
}
