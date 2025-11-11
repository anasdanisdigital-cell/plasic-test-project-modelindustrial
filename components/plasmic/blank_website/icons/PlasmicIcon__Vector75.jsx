/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector75Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 25 11"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M24.475 3.202c0 2.211-1.678 3.965-3.584 5.033-4.803 2.744-12.504 2.744-17.307 0-1.45-.84-2.44-1.83-2.974-2.822a4.4 4.4 0 0 1-.534-1.6C0 3.43 0 0 0 .075c0 1.83 1.22 3.584 3.584 4.956 4.727 2.745 12.504 2.745 17.307 0C23.331 3.66 24.475 0 24.475 0z"
        }
      ></path>
    </svg>
  );
}

export default Vector75Icon;
/* prettier-ignore-end */
