import { Accordion, Box, Text } from "@chakra-ui/react";

const faqList = [
  {
    value: "1",
    q: "What makes XYZ Company's products so unique?",
    a: "At XYZ Company, we pride ourselves on innovation and cutting-edge technology. Our products are crafted with a perfect blend of creativity and functionality, setting them apart from the competition. We constantly strive to push the boundaries of what's possible to deliver a truly exceptional user experience.",
  },
  {
    value: "2",
    q: "How does XYZ Company contribute to sustainability and environmental conservation?",
    a: "XYZ Company is committed to environmental responsibility. We implement eco-friendly practices throughout our production process, from sourcing materials to manufacturing.",
  },
  {
    value: "3",
    q: "What kind of support can customers expect from XYZ Company's customer service team?",
    a: "Our dedicated support team is available 24/7 to assist customers with product usage, troubleshooting, and general inquiries.",
  },
  {
    value: "4",
    q: "How does XYZ Company stay ahead of industry trends?",
    a: "We invest heavily in research and development to stay ahead of market trends and customer needs.",
  },
  {
    value: "5",
    q: "Can you tell us about XYZ Company's commitment to community involvement?",
    a: "We actively support local communities through philanthropic initiatives and volunteer programs.",
  },
];

export function FAQ() {
  return (
    <Box
      as="section"
      id="faq"
      bg="#4a4a4a"
      color="white"
      py="80px"
      px="24px"
    >
      <Text
        textAlign="center"
        fontSize="1.8rem"
        fontWeight="500"
        mb="40px"
      >
        FAQ (คำถามที่พบบ่อย)
      </Text>

      <Accordion.Root
        collapsible
        motionPreset="slide"
        maxW="900px"
        mx="auto"
        defaultValue="1" 
      >
        {faqList.map((item) => (
          <Accordion.Item
            key={item.value}
            value={item.value}
            borderBottom="1px solid rgba(255,255,255,0.4)"
          >
            <Accordion.ItemTrigger
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              py="16px"
              fontSize="0.95rem"
              fontWeight="500"
              _hover={{ opacity: 0.85 }}
            >
              <Text>Q: {item.q}</Text>

              {/* icon ลูกศร (ใช้ Chakra) */}
              <Box
                as="span"
                transition="transform 0.25s ease"
                _groupOpen={{ transform: "rotate(180deg)" }}
              >
                ▾
              </Box>
            </Accordion.ItemTrigger>

            <Accordion.ItemContent
              pb="16px"
              fontSize="0.9rem"
              lineHeight="1.7"
              color="rgba(255,255,255,0.85)"
            >
              <Text>
                <strong>A:</strong> {item.a}
              </Text>
            </Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Box>
  );
}
