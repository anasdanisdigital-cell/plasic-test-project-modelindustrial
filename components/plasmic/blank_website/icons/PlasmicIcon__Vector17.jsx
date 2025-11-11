/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector17Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 1 2"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "m.493.684.25-.518C.764.099.764.031.742.008s-.069 0-.114.068l-.25.518L.13.346C.108.324.062.346.017.414-.006.48-.006.549.017.57l.25.248-.25.517c-.023.068-.023.135 0 .158s.045.022.045 0c.023 0 .046-.023.046-.068L.357.91l.25.247c.022.023.045.023.045 0 .022 0 .045-.022.045-.067.023-.07.023-.136 0-.16z"
        }
        opacity={".3"}
      ></path>
    </svg>
  );
}

export default Vector17Icon;
/* prettier-ignore-end */
