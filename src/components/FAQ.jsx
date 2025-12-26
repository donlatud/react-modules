import { Accordion, Span, Box, Text } from "@chakra-ui/react"


const Demo = () => {
  return (
    <Box 
      maxW="900px" 
      width="100%" 
      mx="auto"
    >
      <Accordion.Root 
        multiple 
        defaultValue={["b"]}
        gap="16px"
        display="flex"
        flexDirection="column"
      >
        {items.map((item, index) => (
          <Accordion.Item 
            key={index} 
            value={item.value}
            borderWidth="1px"
            borderColor="rgba(255, 255, 255, 0.2)"
            borderRadius="8px"
            bg="rgba(255, 255, 255, 0.05)"
            _hover={{
              bg: "rgba(255, 255, 255, 0.1)",
              borderColor: "rgba(255, 255, 255, 0.3)",
            }}
            transition="all 0.2s"
          >
            <Accordion.ItemTrigger
              px="20px"
              py="16px"
              _hover={{
                bg: "rgba(255, 255, 255, 0.05)",
              }}
            >
              <Span 
                flex="1" 
                textAlign="left"
                fontWeight="600"
                fontSize="16px"
                lineHeight="1.5"
              >
                <Text as="span" color="#60a5fa">
                  Q:{" "}
                </Text>
                <Text as="span" color="#fff">
                  {item.title.replace(/^Q:\s*/, "")}
                </Text>
              </Span>
              <Accordion.ItemIndicator />
            </Accordion.ItemTrigger>
            <Accordion.ItemContent>
              <Accordion.ItemBody>
                <Box 
                  px="20px" 
                  pb="20px" 
                  pt="8px"
                  textAlign="left"
                >
                  <Text
                    fontSize="15px"
                    lineHeight="1.8"
                    letterSpacing="0.3px"
                    color="rgba(255, 255, 255, 0.9)"
                  >
                    <Text as="span" color="#34d399" fontWeight="600">
                      A:{" "}
                    </Text>
                    {item.text.replace(/^A:\s*/, "")}
                  </Text>
                </Box>
              </Accordion.ItemBody>
            </Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Box>
  )
}


const items = [
  { value: "a", 
    title: "Q: What makes XYZ Company's products so unique?", 
    text: "A: At XYZ Company, we pride ourselves on innovation and cutting-edge technology. Our products are crafted with a perfect blend of creativity and functionality, setting them apart from the competition. We constantly strive to push the boundaries of what's possible to deliver a truly exceptional user experience." },
  { value: "b", 
    title: "Q: How does XYZ Company contribute to sustainability and environmental conservation?", 
    text: "A: XYZ Company is committed to environmental responsibility. We implement eco-friendly practices throughout our production process, from sourcing materials to manufacturing. Our dedication to sustainability extends beyond our products, as we actively engage in initiatives to reduce our carbon footprint and promote a greener future." },
  { value: "c", 
    title: "Q: What kind of support can customers expect from XYZ Company's customer service team?", 
    text: "A: At XYZ Company, customer satisfaction is our top priority. Our dedicated support team is available 24/7 to address any inquiries or concerns you may have. Whether you need assistance with product usage, troubleshooting, or general information, our knowledgeable and friendly customer service representatives are always ready to provide prompt and effective support." },
  { value: "d", 
    title: "Q: How does XYZ Company stay ahead of industry trends?", 
    text: "A: XYZ Company stays at the forefront of industry trends through continuous research and development. We invest heavily in staying ahead of the curve, monitoring market dynamics, and actively seeking feedback from our customers. By embracing innovation and staying agile, we ensure that our products and services evolve to meet the ever-changing needs of our dynamic customer base." },
  { value: "e", 
    title: "Q: Can you tell us about XYZ Company's commitment to community involvement?", 
    text: "A: XYZ Company is deeply committed to giving back to the communities we serve. We actively engage in philanthropic initiatives, supporting local charities and community projects. Additionally, we encourage our employees to participate in volunteer programs, fostering a culture of social responsibility. By being actively involved in the community, we aim to make a positive impact beyond the products and services we offer." },
]


export function FAQ() {
  return (
    <section id="faq">
      <Box mb="40px">
        <Text
          as="h1"
          fontSize="36px"
          fontWeight="700"
          color="#fff"
          mb="8px"
        >
          FAQ (คำถามที่พบบ่อย)
        </Text>
        <Box 
          width="80px" 
          height="4px" 
          bg="#3b82f6" 
          mx="auto"
          borderRadius="2px"
        />
      </Box>
      <Demo />
    </section>
  )
}

// function FAQ() {
//   return (
//     <section>
//       <h1>FAQ (คำถามที่พบบ่อย)</h1>
//       <ul>
//         <li>
//           <strong>Q: What makes XYZ Company's products so unique?</strong>
//           <br />
//           A: At XYZ Company, we pride ourselves on innovation and cutting-edge
//           technology. Our products are crafted with a perfect blend of
//           creativity and functionality, setting them apart from the competition.
//           We constantly strive to push the boundaries of what's possible to
//           deliver a truly exceptional user experience.
//         </li>

//         <li>
//           <strong>
//             Q: How does XYZ Company contribute to sustainability and
//             environmental conservation?
//           </strong>
//           <br />
//           A: XYZ Company is committed to environmental responsibility. We
//           implement eco-friendly practices throughout our production process,
//           from sourcing materials to manufacturing. Our dedication to
//           sustainability extends beyond our products, as we actively engage in
//           initiatives to reduce our carbon footprint and promote a greener
//           future.
//         </li>

//         <li>
//           <strong>
//             Q: What kind of support can customers expect from XYZ Company's
//             customer service team?
//           </strong>
//           <br />
//           A: At XYZ Company, customer satisfaction is our top priority. Our
//           dedicated support team is available 24/7 to address any inquiries or
//           concerns you may have. Whether you need assistance with product usage,
//           troubleshooting, or general information, our knowledgeable and
//           friendly customer service representatives are always ready to provide
//           prompt and effective support.
//         </li>

//         <li>
//           <strong>
//             Q: How does XYZ Company stay ahead of industry trends?
//           </strong>
//           <br />
//           A: XYZ Company stays at the forefront of industry trends through
//           continuous research and development. We invest heavily in staying
//           ahead of the curve, monitoring market dynamics, and actively seeking
//           feedback from our customers. By embracing innovation and staying
//           agile, we ensure that our products and services evolve to meet the
//           ever-changing needs of our dynamic customer base.
//         </li>

//         <li>
//           <strong>
//             Q: Can you tell us about XYZ Company's commitment to community
//             involvement?
//           </strong>
//           <br />
//           A: XYZ Company is deeply committed to giving back to the communities
//           we serve. We actively engage in philanthropic initiatives, supporting
//           local charities and community projects. Additionally, we encourage our
//           employees to participate in volunteer programs, fostering a culture of
//           social responsibility. By being actively involved in the community, we
//           aim to make a positive impact beyond the products and services we
//           offer.
//         </li>
//       </ul>
//     </section>
//   );
// }
