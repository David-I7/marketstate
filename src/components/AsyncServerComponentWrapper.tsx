import React, { ReactElement } from "react";
import { NetworkReqReturnType } from "@/interfaces/networkReq";

type AsyncServerComponentWrapperProps<T> = {
  promiseData: Promise<NetworkReqReturnType<T>>;
  children: ReactElement;
};

export default async function AsyncServerComponentWrapper<T>({
  promiseData,
  children,
}: AsyncServerComponentWrapperProps<T>) {
  const data = await promiseData;
  if (data.error) throw data.error;

  const clonedNode = React.cloneElement(children, { data: data.data });

  return <>{clonedNode}</>;
}
