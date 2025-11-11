/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector52Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 20 21"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M19.42.225v9.182L0 20.547v-9.025c0-.135.045-.292.136-.428.09-.134.204-.27.317-.337L19.126.045c.068-.023.113-.045.159-.045.022 0 .09 0 .136.112z"
        }
      ></path>
    </svg>
  );
}

export default Vector52Icon;
/* prettier-ignore-end */
