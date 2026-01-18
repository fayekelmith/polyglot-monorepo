import React from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px",
      }}
    >
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <small>ID: {user.id}</small>
    </div>
  );
}
