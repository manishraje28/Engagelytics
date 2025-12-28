
import { CardTitle, CardDescription, CardHeader, CardContent } from "@/components/ui/card";

export default function DataDeletionPage() {
  return (
    <>
      <CardHeader>
        <CardTitle>Data Deletion Request</CardTitle>
        <CardDescription>
          Instructions for requesting the deletion of your data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>
          At Engagelytics, we respect your right to privacy and control over your personal information.
        </p>
        <p>
          In accordance with Meta platform policies (Facebook and Instagram) and privacy regulations such as GDPR, you can request the complete deletion of data we have collected through your connection with our applications.
        </p>
        <p>
          To request the deletion of your data, please send an email to <a href="mailto:privacy@engagelytics.app" className="underline">privacy@engagelytics.app</a> with the subject "Data Deletion Request". We will contact you to confirm your identity and process your request within the legally stipulated timeframe.
        </p>
         <p>
          Once the request is processed, all your linked data and analytics will be permanently deleted from our systems.
        </p>
      </CardContent>
    </>
  );
}
