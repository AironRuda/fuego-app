"use client";

import { useGetOrderTimeline } from "../hooks/useCart";
import { IGetOrderTimelineCriteria } from "../../domain/models";
import { useState } from "react";
import PagiantionComponent from "./PagiantionComponent";

interface Props {
  orderId: string;
}

export default function OrderContainer({ orderId }: Props) {
  const [criteria, setCriteria] = useState<IGetOrderTimelineCriteria>({
    orderId: orderId,
    page: 1,
    pageSize: 10,
  });

  const { getOrderTimeline } = useGetOrderTimeline(criteria);

  if (!getOrderTimeline) {
    return <div>Loading...</div>;
  }
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold text-center">Order Timeline</h1>
      <h2 className="text-2xl font-bold">Order id: {orderId}</h2>
      <div className="flex flex-col gap-2 w-full">
        {getOrderTimeline.data.map((item) => (
          <div
            key={item.id}
            className="w-full grid grid-cols-4 gap-2 justify-between border border-gray-200 rounded-lg p-4"
          >
            <p>Event type: {item.type}</p>
            <p>Source: {item.source}</p>
            <p>User ID: {item.userId}</p>
            <p>Timestamp: {item.timestamp}</p>
          </div>
        ))}
      </div>
      <PagiantionComponent
        currentPage={criteria.page}
        totalPages={getOrderTimeline.pagination.totalPages}
        onPageChange={(page) => setCriteria({ ...criteria, page })}
      />
    </div>
  );
}
