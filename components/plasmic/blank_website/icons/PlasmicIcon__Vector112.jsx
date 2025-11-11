/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector112Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 23 5"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M22.645 4.422H0c.61-.838 1.525-1.677 2.745-2.363 4.803-2.745 12.504-2.745 17.231 0 1.22.686 2.135 1.448 2.669 2.363"
        }
        opacity={".3"}
      ></path>
    </svg>
  );
}

export default Vector112Icon;
/* prettier-ignore-end */
