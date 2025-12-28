
import { CardTitle, CardDescription, CardHeader, CardContent } from "@/components/ui/card";

export default function DeauthorizePage() {
  return (
    <>
      <CardHeader>
        <CardTitle>Application Deauthorization</CardTitle>
        <CardDescription>
          Information about the deauthorization process.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          If you have reached this page, you have likely removed Engagelytics's access from your Facebook or Instagram settings.
        </p>
        <p className="mt-4">
          We have received the notification and, if we had any access data associated with your account, it has been deleted from our systems. No further access to your social media data will be made.
        </p>
         <p className="mt-4">
          Thank you for using Engagelytics.
        </p>
      </CardContent>
    </>
  );
}
