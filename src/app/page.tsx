"use client"

import { useDeleteTodosMutation, useGetTodosQuery } from "../api/todo";
import { IData } from "../types/todo";

export default function Home() {
  const { data, isFetching, isLoading, refetch } = useGetTodosQuery(null);
  const [deleteUser] = useDeleteTodosMutation();

  return (
    <>
      {data?.data?.map((e: IData) => {
        return (
          <div>
            <h1>{e.name}</h1>
            <h1>{e.description}</h1>
            <button
              className="border p-3 rounded bg-red-500"
              onClick={() => {
                (deleteUser(e.id), refetch());
              }}
            >
              delete
            </button>
          </div>
        );
      })}
    </>
  );
}
