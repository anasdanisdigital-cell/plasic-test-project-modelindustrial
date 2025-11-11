/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Group17Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 9 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M8.616 1.372v.763c0-.153-.076-.229-.229-.381-.229-.077-.305-.077-.457-.077h-.534c-.153 0-.381.077-.61.153s-.534.152-.839.229c-.457.152-.991.228-1.372.305-.458.076-.915.152-1.296.152-.458 0-.84 0-1.22-.076a3.6 3.6 0 0 1-1.144-.458c-.229-.152-.458-.305-.61-.457C.152 1.373 0 1.144 0 .915V0v.153c0 .228.152.38.305.61.152.152.381.304.61.457q.571.343 1.144.457c.38.077.762.153 1.22.077.38 0 .838-.077 1.296-.153.457-.076.915-.228 1.372-.305.305-.076.61-.152.839-.229.229-.152.457-.152.61-.152h.534c.152 0 .305.076.38.152.153.077.306.153.306.305"
        }
      ></path>
    </svg>
  );
}

export default Group17Icon;
/* prettier-ignore-end */
