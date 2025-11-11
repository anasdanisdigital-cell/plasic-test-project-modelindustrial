/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector16Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 1 2"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.923.034c0-.045-.045-.045-.068 0l-.113.27C.561.28.312.46.153.799c-.204.428-.204.945 0 1.125.113.09.227.09.363.023.136-.068.271-.225.362-.45.023-.045.023-.113 0-.135s-.068 0-.09.045c-.16.315-.408.472-.544.315-.159-.135-.159-.518 0-.856.113-.225.272-.36.408-.36L.56.71C.537.755.56.822.583.8l.34-.225a.17.17 0 0 0 .045-.09z"
        }
        opacity={".3"}
      ></path>
    </svg>
  );
}

export default Vector16Icon;
/* prettier-ignore-end */
