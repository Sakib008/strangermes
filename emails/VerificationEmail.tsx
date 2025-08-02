import {Html, Head, Font,Preview,Row, Section, Heading, Text} from '@react-email/components';

interface VerificationEmailProp{
    username : string,
    otp : string
}

export default function VerificationEmail({username,otp}: VerificationEmailProp){
    return (
        <Html lang='en' dir='ltr'>
           <Head>
            <title>
                <Font fontFamily='Roboto' fallbackFontFamily={'Verdana'} webFont={{
                    url : 'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap',
                    format : 'woff2'
                }} 
                fontWeight={400}
                fontStyle='normal'
                />
            </title>

            </Head> 
            <Preview>
                Here&apos;s your Verification Code : {otp}
            </Preview>
            <Section>
                <Row>
                    <Heading as='h2'>Hello {username}</Heading>
                </Row>
                <Row>
                    <Text>
                        Thank you for registering. Please use the following Verification code to complete your registration : 
                    </Text>
                </Row>
                <Row>
                    <Text>{otp}</Text>
                </Row>
                <Row>
                    <Text>
                        If you didn&apos;t request this code,please ignore this email.
                    </Text>
                </Row>
            </Section>

        </Html>
    )

}


