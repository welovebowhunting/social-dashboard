import { ChannelsExplorer } from "@/components/ChannelsExplorer";
import { PageHeader } from "@/components/PageHeader";

export default function ChannelsPage() {
  return (
    <>
      <PageHeader
        title="Kênh social media"
        description="Thêm và theo dõi các kênh social media của bạn"
      />

      <ChannelsExplorer />
    </>
  );
}
