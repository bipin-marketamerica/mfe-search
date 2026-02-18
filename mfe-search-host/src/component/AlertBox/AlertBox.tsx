import React, { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { alertBoxAtom } from "mfeStore/store";
import { IAlertBox } from "../../utils/types/types";
import "./AlertBox.scss";

const EmptyAlertBox: IAlertBox = {
  text: "",
  show: false,
  type: "",
};

interface AlertBoxProps {}
const AlertBox: React.FC<AlertBoxProps> = () => {
  const [alertBoxState, setAlertBoxState] = useAtom<IAlertBox>(alertBoxAtom);

  useEffect(() => {
    if (alertBoxState.show) {
      setTimeout(() => {
        setAlertBoxState(EmptyAlertBox);
      }, 10000);
    }
  }, [alertBoxState.show]);

  return (
    <>
      <div
        className={`mfe-alert ${
          alertBoxState.show ? "mfe-visible" : ""
        } mfe-alert-${alertBoxState.type}`}
      >
        <p>{alertBoxState.text}</p>
        <span
          className="mfe-close"
          onClick={() => setAlertBoxState(EmptyAlertBox)}
        >
          x
        </span>
      </div>
    </>
  );
};
export default AlertBox;
