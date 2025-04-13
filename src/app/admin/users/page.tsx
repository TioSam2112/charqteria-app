"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useRegister from "@/hooks/useRegister";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase.config";
import { UsersTable } from "@/components/admin/users/UserTable";
import { DeleteUserDialog } from "@/components/admin/users/DeleteUserDialog";
import { User } from "@/types/globals";
import { Button } from "@/components/helpers/components/ui/button";
import Link from "next/link";

const UsersPage = () => {
  const router = useRouter();
  const { deleteUser } = useRegister();
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersSnapshot = await getDocs(collection(db, "users"));
        const usersData = usersSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as User[];
        setUsers(usersData);
      } catch (error: any) {
        setError("Error cargando usuarios: " + error.message);
      }
    };

    fetchUsers();
  }, []);

  const handleEdit = (userId: string) => {
    router.push(`/admin/users/${userId}/edit`);
  };

  const handleDelete = async (confirmed: boolean) => {
    if (confirmed && userToDelete) {
      try {
        await deleteUser(userToDelete);
        setUserToDelete(null);
        router.refresh();
      } catch (error: any) {
        setError(error.message);
      }
    } else {
      setUserToDelete(null);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Menú de usuarios</h1>
        <Button className="cursor-pointer">
          <Link href="/admin/users/new">Crear nuevo usuario</Link>
        </Button>
      </div>
      <UsersTable
        users={users}
        onEdit={handleEdit}
        onDelete={setUserToDelete}
      />
      <DeleteUserDialog
        isOpen={!!userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={handleDelete}
      />
      <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    </div>
  );
};

export default UsersPage;
