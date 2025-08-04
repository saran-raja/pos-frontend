'use client';
import { notification as antNotification } from "antd";
import { ArgsProps } from "antd/es/notification/interface"; // Ant Design v5 type path
import { CloseOutlined } from "@ant-design/icons";
import styled from "styled-components";

export type NotificationType = "success" | "info" | "warning" | "error";
export type NotificationPlacement = "topLeft" | "topRight" | "bottomLeft" | "bottomRight";

interface CustomNotificationProps extends Omit<ArgsProps, "type"> {
  type: NotificationType;
  placement?: NotificationPlacement;
}

export const NotificationMessage = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

export const NotificationDescription = styled.div`
  font-size: 13px;
  margin-top: 4px;
`;

export const NotificationCloseIcon = styled(CloseOutlined)`
  font-size: 18px;
`;

export const notification: {
  (props: CustomNotificationProps): void;
  destroy: () => void;
} = ({
  type,
  message,
  description,
  style,
  placement = "topRight",
  ...restProps
}) => {
  if (typeof window === "undefined") return;
  const notificationProps: ArgsProps = {
    message: message ? <NotificationMessage>{message}</NotificationMessage> : undefined,
    description: description ? <NotificationDescription>{description}</NotificationDescription> : undefined,
    closeIcon: <NotificationCloseIcon />,
    placement,
    style: style ?? {
      maxWidth: 600,
      borderRadius: 8,
    },
    ...restProps,
  };

   antNotification[type](notificationProps);
};

 notification.destroy = () => {
  antNotification.destroy();
};
