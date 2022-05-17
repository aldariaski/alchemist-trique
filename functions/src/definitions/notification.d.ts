import { IGeneral } from ".";

declare namespace INotification {

    interface INotificationInformationData {
        notificationId: string;
        title: string;
        description: string;
        fcmToken: string;
        createdAt: number;
        uid: string;
    }

    interface INotificationInformation {
        title: string;
        description: string;
        fcmToken: string;
        createdAt: number;
        uid: string;
    }
    
    interface ICreateNotification {
        title: string;
        description: string;
        fcmToken: string;
        uid: string;
    }
}

declare namespace INotificationController {
    interface IPostFCMTokenRequest {
        token?: string;
    }

    interface IPostNotificationRequest {
        title: string;
        description: string;
    }

    interface IGetNotificationRequest {
        notificationId: string;
    }
    
    interface IGetMyNotificationParamRequest {
        page?: number;
        limit?: number;
    }
}

export { INotification, INotificationController }