/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group3Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.159 1.103c-.068 0-.114-.023-.136-.09C-.023.945 0 .833.09.788L1.428.022c.068-.045.18-.022.226.068.046.068.023.18-.068.225L.25 1.08c-.022.023-.045.023-.09.023zm0 .765c-.068 0-.114-.022-.136-.09-.046-.067-.023-.18.068-.225L1.428.788c.068-.045.181-.022.226.068.046.067.023.18-.068.225L.25 1.846c-.022.022-.045.022-.09.022zm0 .765c-.068 0-.114-.023-.136-.09-.046-.068-.023-.18.068-.225l1.337-.765a.16.16 0 0 1 .226.067c.046.068.023.18-.068.225L.25 2.61c-.022.023-.045.023-.09.023z"
        }
        opacity={".2"}
      ></path>
    </svg>
  );
}

export default Group3Icon;
/* prettier-ignore-end */
