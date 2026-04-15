import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VStack, HStack, Button, Text, Box, Card, CardBody } from '@chakra-ui/react';
import { ArrowBackIcon } from '@chakra-ui/icons';
import FormRenderer from '../components/Renderer/FormRenderer';

function FormPage({ forms }) {
  const { formId } = useParams();
  const navigate = useNavigate();

  const form = useMemo(() => {
    return forms.find((f) => f.id === formId);
  }, [formId, forms]);

  if (!form) {
    return (
      <Card>
        <CardBody textAlign="center" py={12}>
          <Text color="gray.500" fontSize="lg" mb={4}>
            Form not found
          </Text>
          <Button onClick={() => navigate('/')} leftIcon={<ArrowBackIcon />}>
            Back to Forms
          </Button>
        </CardBody>
      </Card>
    );
  }

  if (form.fields.length === 0) {
    return (
      <Card>
        <CardBody textAlign="center" py={12}>
          <Text color="gray.500" fontSize="lg" mb={4}>
            This form has no fields yet
          </Text>
          <Button onClick={() => navigate('/')} leftIcon={<ArrowBackIcon />}>
            Back to Forms
          </Button>
        </CardBody>
      </Card>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <HStack>
        <Button
          leftIcon={<ArrowBackIcon />}
          variant="ghost"
          onClick={() => navigate('/')}
        >
          Back
        </Button>
      </HStack>

      <Box textAlign="center">
        <Text fontSize="2xl" fontWeight="bold">
          {form.name}
        </Text>
        <Text color="gray.600">Please fill out the form below</Text>
      </Box>

      <FormRenderer form={form} onSubmit={() => navigate('/')} />
    </VStack>
  );
}

export default FormPage;
