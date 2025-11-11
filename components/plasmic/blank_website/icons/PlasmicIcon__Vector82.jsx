/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector82Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 4"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M1.754 2.821v.839c0-.076 0-.153-.077-.229a1.6 1.6 0 0 0-.305-.457c-.152-.153-.305-.382-.533-.61-.153-.23-.382-.458-.534-.687C.152 1.45.076 1.22 0 .991V0v.153C.076.38.152.61.305.839c.152.228.305.457.534.686.228.229.38.457.533.61s.23.381.305.457c.077.077.077.153.077.23z"
        }
      ></path>
    </svg>
  );
}

export default Vector82Icon;
/* prettier-ignore-end */
