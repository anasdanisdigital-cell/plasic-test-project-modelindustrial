/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group9Icon(props) {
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
          "M1.754 2.821v.839c0-.076 0-.153-.077-.229-.076-.152-.152-.305-.304-.457-.153-.153-.306-.382-.534-.61-.153-.23-.382-.458-.534-.687C.152 1.45.076 1.22 0 .991V0v.153C.076.38.152.61.305.839c.152.228.305.457.534.686.228.229.381.457.534.61.152.152.228.381.304.457.077.077.077.153.077.23z"
        }
      ></path>
    </svg>
  );
}

export default Group9Icon;
/* prettier-ignore-end */
