import React from "react";
import { handleDragOver } from "@/utils/events";
import { CRYPTO_TABLE_HEADINGS } from "@/data/table";
import DraggableItem from "./DraggableItem";
import { useContext } from "react";
import { CryptoTableContext } from "@/app/context/CryptoTableContext";

const DraggableTableColumns = () => {
  const [state, dispatch] = useContext(CryptoTableContext);

  return (
    <div className="flex flex-col gap-3 bg-surface-container-normal p-3">
      Your table
      <ol onDragOver={(e) => handleDragOver(e)} className="flex flex-col gap-2">
        <DraggableItem label={CRYPTO_TABLE_HEADINGS.NAME} draggable={false} />
        <DraggableItem label={CRYPTO_TABLE_HEADINGS.PRICE} draggable={false} />
        {state.selectedColumnsNames.map((name) => (
          <DraggableItem key={`draggable_${name}`} label={name} />
        ))}
      </ol>
    </div>
  );
};

export default DraggableTableColumns;
