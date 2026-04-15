import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VStack, HStack, Button, Text, Box, Card, CardBody } from '@chakra-ui/react';
import { ArrowBackIcon } from '@chakra-ui/icons';
import AnalyticsDashboard from '../components/Analytics/Analytics';

function AnalyticsPage({ forms }) {
  const { formId } = useParams();
  const navigate = useNavigate();

  const form = useMemo(() => {
    return forms.find((f) => f.id === formId);
  }, [formId, forms]);

  const submissions = useMemo(() => {
    const allSubmissions = JSON.parse(localStorage.getItem('submissions') || '[]');
    return allSubmissions.filter((s) => s.formId === formId);
  }, [formId]);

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

  return (
    <VStack spacing={6} align="stretch">
      <HStack justify="space-between">
        <HStack>
          <Button
            leftIcon={<ArrowBackIcon />}
            variant="ghost"
            onClick={() => navigate('/')}
          >
            Back
          </Button>
        </HStack>
        <HStack>
          <Button
            as="a"
            href={`/form/${formId}`}
            target="_blank"
            variant="outline"
            size="sm"
          >
            Preview Form
          </Button>
        </HStack>
      </HStack>

      <Box>
        <Text fontSize="2xl" fontWeight="bold">
          {form.name} - Analytics
        </Text>
        <Text color="gray.600">
          Detailed insights and conversion funnel data
        </Text>
      </Box>

      <AnalyticsDashboard form={form} submissions={submissions} />
    </VStack>
  );
}

export default AnalyticsPage;
