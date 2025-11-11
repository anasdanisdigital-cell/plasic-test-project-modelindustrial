/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector100Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 25 15"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M24.322 7.09c0 1.068-.38 2.06-1.22 3.05a10.5 10.5 0 0 1-2.363 1.983c-4.804 2.745-12.504 2.745-17.232 0-.99-.61-1.83-1.22-2.363-1.982C.38 9.149 0 8.158 0 7.09c0-.915.305-1.83.915-2.669.61-.838 1.525-1.677 2.745-2.363 4.803-2.745 12.504-2.745 17.231 0 1.22.686 2.135 1.524 2.669 2.363.457.839.762 1.754.762 2.669"
        }
      ></path>
    </svg>
  );
}

export default Vector100Icon;
/* prettier-ignore-end */
