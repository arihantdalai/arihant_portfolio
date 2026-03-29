import {
  Heading,
  Text,
  Button,
  Avatar,
  RevealFx,
  Column,
  Row,
  Schema,
  Meta,
} from "@once-ui-system/core";
import { home, about, person, baseURL, routes } from "@/resources";
import { Mailchimp } from "@/components";
import { Posts } from "@/components/blog/Posts";
import { Projects } from "@/components/work/Projects";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <Column maxWidth="m" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={home.image}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m">
        <Column maxWidth="s" horizontal="center" align="center">
          <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="16">
            <Heading as="h1" wrap="balance" variant="display-strong-l">
              {home.headline}
            </Heading>
          </RevealFx>
          <RevealFx translateY="8" delay={0.2} fillWidth horizontal="center" paddingBottom="32">
            <Text as="p" wrap="balance" onBackground="neutral-weak" variant="heading-default-xl">
              {home.subline}
            </Text>
          </RevealFx>
          <RevealFx paddingTop="12" delay={0.4} horizontal="center" paddingLeft="12">
            <Button
              id="about"
              data-border="rounded"
              href={about.path}
              variant="secondary"
              size="m"
              weight="default"
              arrowIcon
            >
              <Row gap="8" vertical="center" paddingRight="4">
                {about.avatar.display && (
                  <Avatar
                    marginRight="8"
                    style={{ marginLeft: "-0.75rem" }}
                    src={person.avatar}
                    size="m"
                  />
                )}
                {about.title}
              </Row>
            </Button>
          </RevealFx>
        </Column>
      </Column>
      {routes["/blog"] && (
        <Column
          fillWidth
          gap="24"
          marginBottom="l"
          marginTop="24"
          background="surface"
          border="neutral-alpha-weak"
          radius="l"
          paddingY="24"
          style={{ backdropFilter: "blur(var(--static-space-1))" }}
        >
          <Row fillWidth gap="24" s={{ direction: "column" }}>
            <Row flex={1} paddingLeft="l" paddingTop="8">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                Latest from the Posts
              </Heading>
            </Row>
            <Row flex={3} paddingX="20">
              <Posts range={[1, 2]} columns="2" />
            </Row>
          </Row>
        </Column>
      )}
      {routes["/work"] && (
        <Column
          fillWidth
          gap="24"
          marginBottom="l"
          marginTop="24"
          background="surface"
          border="neutral-alpha-weak"
          radius="l"
          paddingY="24"
          style={{ backdropFilter: "blur(var(--static-space-1))" }}
        >
          <Row fillWidth gap="24" s={{ direction: "column" }}>
            <Row flex={1} paddingLeft="l" paddingTop="8">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                Latest from the Projects
              </Heading>
            </Row>
            <Row flex={3} fillWidth>
              <Projects range={[1, 2]} uniformCards />
            </Row>
          </Row>
        </Column>
      )}
      <Mailchimp />
    </Column>
  );
}
