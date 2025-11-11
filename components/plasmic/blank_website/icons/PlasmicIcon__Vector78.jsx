/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector78Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 21 11"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M20.358 5.375c-.23 1.296-1.22 2.669-2.974 3.66-4.041 2.287-10.522 2.287-14.487 0C1.144 8.044.152 6.748 0 5.452c.152-1.373 1.144-2.745 2.897-3.737 4.041-2.287 10.522-2.287 14.487 0 1.754.992 2.745 2.288 2.974 3.66"
        }
      ></path>
    </svg>
  );
}

export default Vector78Icon;
/* prettier-ignore-end */
