/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group15Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 4 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M0 2.516v-.839c.076-.152.305-.38.839-.686.457-.229.915-.457 1.372-.61C2.745.23 3.202.076 3.584 0v.762c-.458.077-.915.23-1.373.382a5.7 5.7 0 0 0-1.372.61C.38 2.059.076 2.287 0 2.44z"
        }
      ></path>
    </svg>
  );
}

export default Group15Icon;
/* prettier-ignore-end */
