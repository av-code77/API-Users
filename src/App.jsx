import React, { useRef, useState } from "react";
import Header from "./components/Header";
import AddDialog from "./components/AddDialog";
import { addUser } from "./data/request";

const App = () => {
  const [data, setData] = useState([]);

  const [addIsLoading, setAddIsLoading] = useState(false);

  const addDialog = useRef(null);
  const openAddDialog = () => {
    addDialog.current?.showModal();
  };

  const handleAddUser = async (user) => {
    setAddIsLoading(true);

    try {
      const res = await addUser(user);

      setData((prev) => [...prev, res]);

      return true;
    } catch (error) {
      console.error(error);
    } finally {
      setAddIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <Header openDialog={openAddDialog} />
        <AddDialog
          addDialog={addDialog}
          isLoading={addIsLoading}
          onAdd={handleAddUser}
        />
        <main></main>
      </div>
    </div>
  );
};

export default App;
