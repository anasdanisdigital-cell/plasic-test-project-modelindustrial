/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group7Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 5 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M0 1.372V.38C.076.305.152.23.305.152.534 0 .839 0 1.144 0s.686.153 1.143.381c.458.229.763.534 1.068.763.305.305.534.533.686.762v.839c-.152-.229-.381-.534-.686-.763-.305-.305-.686-.533-1.068-.762C1.83.99 1.525.839 1.144.839c-.305 0-.61 0-.839.152-.153.076-.229.153-.305.229.076.076 0 .076 0 .152"
        }
      ></path>
    </svg>
  );
}

export default Group7Icon;
/* prettier-ignore-end */
