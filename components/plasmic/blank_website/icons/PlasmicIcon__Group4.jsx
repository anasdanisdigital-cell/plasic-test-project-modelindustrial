/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group4Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 3 49"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M0 46.629c0 .427.317.967.68 1.192l.566.315c.34.203.884.225 1.27.068-.318.112-.567-.068-.567-.45V1.778q0-.338.204-.675L.204 0Q0 .338 0 .675V46.63z"
        }
        opacity={".3"}
      ></path>
    </svg>
  );
}

export default Group4Icon;
/* prettier-ignore-end */
