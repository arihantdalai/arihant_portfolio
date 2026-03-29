"use client";

import { useRouter } from "next/navigation";
import {
  Avatar,
  Card,
  Column,
  Flex,
  Heading,
  Row,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { formatDate } from "@/utils/formatDate";

interface ProjectCardProps {
  href: string;
  title: string;
  titleAs?: React.ComponentProps<typeof Heading>["as"];
  content: string;
  description: string;
  avatars: { src: string }[];
  authorName?: string;
  publishedAt?: string;
  link: string;
  uniformHeight?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  title,
  titleAs = "h2",
  content,
  description,
  avatars,
  authorName,
  publishedAt,
  link,
  uniformHeight = false,
}) => {
  const router = useRouter();

  const isInteractiveTarget = (target: EventTarget | null) => {
    if (!(target instanceof Element)) {
      return false;
    }

    return Boolean(target.closest("a, button, input, textarea, select, summary"));
  };

  const navigateToCaseStudy = () => {
    router.push(href);
  };

  const handleCardClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isInteractiveTarget(event.target)) {
      return;
    }

    navigateToCaseStudy();
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      navigateToCaseStudy();
    }
  };

  return (
    <Column
      fillWidth
      role="link"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      aria-label={title ? `Open ${title}` : "Open project"}
      style={{ cursor: "pointer", height: uniformHeight ? "100%" : undefined }}
    >
      <Card
        fillWidth
        gap="24"
        background="surface"
        border="neutral-alpha-weak"
        radius="l"
        padding="8"
        shadow="s"
        style={{
          backdropFilter: "blur(var(--static-space-1))",
          height: uniformHeight ? "100%" : undefined,
        }}
      >
        <Column
          fillWidth
          paddingX="l"
          paddingTop="8"
          paddingBottom="20"
          gap="20"
          style={{
            minHeight: uniformHeight ? "18rem" : undefined,
            height: uniformHeight ? "100%" : undefined,
          }}
        >
          {(avatars?.length > 0 || authorName || publishedAt) && (
            <Row gap="24" vertical="center" wrap>
              {(avatars?.length > 0 || authorName) && (
                <Row vertical="center" gap="16">
                  {avatars?.[0]?.src && <Avatar src={avatars[0].src} size="s" />}
                  {authorName && <Text variant="label-default-s">{authorName}</Text>}
                </Row>
              )}
              {publishedAt && (
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  {formatDate(publishedAt, false)}
                </Text>
              )}
            </Row>
          )}
          {title && (
            <Heading
              as={titleAs}
              wrap="balance"
              variant="heading-strong-l"
              style={{
                display: uniformHeight ? "-webkit-box" : undefined,
                WebkitLineClamp: uniformHeight ? 2 : undefined,
                WebkitBoxOrient: uniformHeight ? "vertical" : undefined,
                overflow: uniformHeight ? "hidden" : undefined,
              }}
            >
              {title}
            </Heading>
          )}
          {description?.trim() && (
            <Text
              wrap="balance"
              variant="body-default-s"
              onBackground="neutral-weak"
              style={{
                display: uniformHeight ? "-webkit-box" : undefined,
                WebkitLineClamp: uniformHeight ? 3 : undefined,
                WebkitBoxOrient: uniformHeight ? "vertical" : undefined,
                overflow: uniformHeight ? "hidden" : undefined,
              }}
            >
              {description}
            </Text>
          )}
          <Flex gap="24" wrap style={{ marginTop: uniformHeight ? "auto" : undefined }}>
            {content?.trim() && (
              <SmartLink
                suffixIcon="arrowRight"
                style={{ margin: "0", width: "fit-content" }}
                href={href}
              >
                <Text variant="body-default-s">Read case study</Text>
              </SmartLink>
            )}
            {link && (
              <SmartLink
                suffixIcon="arrowUpRightFromSquare"
                style={{ margin: "0", width: "fit-content" }}
                href={link}
              >
                <Text variant="body-default-s">View project</Text>
              </SmartLink>
            )}
          </Flex>
        </Column>
      </Card>
    </Column>
  );
};
