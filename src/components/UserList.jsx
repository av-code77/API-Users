import React from "react";
import UserCard from "./UserCard";

const UserList = ({ users }) => {
  return (
    <section className="mx-auto grid grid-cols-1 mt-[20px] gap-4 md:grid-cols-2">
      {users.map((el) => (
        <UserCard
          key={el.id}
          name={el.name}
          age={el.age}
          avatar={el.avatar}
          email={el.email}
          status={el.status}
        />
      ))}
    </section>
  );
};

export default UserList;
