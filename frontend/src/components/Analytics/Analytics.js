import React, { useMemo } from 'react';
import {
  Box,
  Grid,
  GridItem,
  VStack,
  HStack,
  Card,
  CardBody,
  Text,
  Progress,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  SimpleGrid,
} from '@chakra-ui/react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

function AnalyticsDashboard({ form, submissions }) {
  const analytics = useMemo(() => {
    if (!submissions || submissions.length === 0) {
      return {
        totalSubmissions: 0,
        completionRate: 0,
        avgFieldsCompleted: 0,
        fieldStats: [],
        funnelData: [],
        responsesByField: {},
      };
    }

    // Basic stats
    const totalSubmissions = submissions.length;
    const avgCompletionRate =
      submissions.reduce((sum, s) => sum + parseFloat(s.completionRate), 0) /totalSubmissions;

    // Field completion stats
    const fieldStats = form.fields.map((field) => {
      const completed = submissions.filter(
        (s) => s.responses[field.id] && s.responses[field.id].trim() !== ''
      ).length;
      return {
        label: field.label,
        name: field.id,
        completed,
        total: totalSubmissions,
        completionRate: ((completed / totalSubmissions) * 100).toFixed(1),
      };
    });

    // Funnel data - shows drop-off by field
    const funnelData = fieldStats.map((stat) => ({
      name: stat.label.substring(0, 15),
      value: parseInt(stat.completionRate),
    }));

    // Response distribution by field
    const responsesByField = {};
    form.fields.forEach((field) => {
      if (field.type === 'select' || field.type === 'radio') {
        const distribution = {};
        submissions.forEach((s) => {
          const response = s.responses[field.id];
          if (response) {
            distribution[response] = (distribution[response] || 0) + 1;
          }
        });
        responsesByField[field.id] = Object.entries(distribution).map(([name, value]) => ({
          name,
          value,
        }));
      }
    });

    return {
      totalSubmissions,
      completionRate: avgCompletionRate.toFixed(1),
      avgFieldsCompleted: fieldStats.reduce((sum, s) => sum + s.completed, 0) / totalSubmissions,
      fieldStats,
      funnelData,
      responsesByField,
    };
  }, [form, submissions]);

  const COLORS = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#6366F1'];

  return (
    <VStack spacing={8} align="stretch">
      {/* Key Metrics */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
        <Card>
          <CardBody>
            <Stat>
              <StatLabel>Total Submissions</StatLabel>
              <StatNumber fontSize="3xl">{analytics.totalSubmissions}</StatNumber>
              <StatHelpText>form responses collected</StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Stat>
              <StatLabel>Avg. Completion Rate</StatLabel>
              <StatNumber fontSize="3xl">{analytics.completionRate}%</StatNumber>
              <StatHelpText>across all submissions</StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Stat>
              <StatLabel>Avg Fields Completed</StatLabel>
              <StatNumber fontSize="3xl">{analytics.avgFieldsCompleted.toFixed(1)}</StatNumber>
              <StatHelpText>out of {form.fields.length} fields</StatHelpText>
            </Stat>
          </CardBody>
        </Card>
      </SimpleGrid>

      {/* Field Completion Rates */}
      <Card>
        <CardBody>
          <Text fontWeight="bold" mb={6} fontSize="lg">
            Field Completion Rates
          </Text>
          <VStack spacing={4} align="stretch">
            {analytics.fieldStats.map((field) => (
              <Box key={field.name}>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" fontWeight="500">
                    {field.label}
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    {field.completed}/{field.total} ({field.completionRate}%)
                  </Text>
                </HStack>
                <Progress
                  value={parseInt(field.completionRate)}
                  size="sm"
                  colorScheme="purple"
                  rounded="full"
                />
              </Box>
            ))}
          </VStack>
        </CardBody>
      </Card>

      <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
        {/* Funnel Chart */}
        <Card>
          <CardBody>
            <Text fontWeight="bold" mb={4} fontSize="lg">
              Conversion Funnel
            </Text>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.funnelData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* Drop-off Rate */}
        <Card>
          <CardBody>
            <Text fontWeight="bold" mb={4} fontSize="lg">
              Drop-off Analysis
            </Text>
            <VStack spacing={3} align="stretch">
              {analytics.fieldStats.map((field, idx) => {
                const dropoff =
                  idx === 0
                    ? 0
                    : analytics.fieldStats[idx - 1].completionRate -
                    field.completionRate;
                return (
                  <Box key={field.name}>
                    <HStack justify="space-between">
                      <Text fontSize="sm">{field.label}</Text>
                      <Text fontSize="sm" fontWeight="bold">
                        {dropoff.toFixed(1)}% drop-off
                      </Text>
                    </HStack>
                  </Box>
                );
              })}
            </VStack>
          </CardBody>
        </Card>
      </Grid>

      {/* Response Distribution for Select/Radio Fields */}
      {Object.keys(analytics.responsesByField).length > 0 && (
        <Card>
          <CardBody>
            <Text fontWeight="bold" mb={6} fontSize="lg">
              Response Distribution
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              {Object.entries(analytics.responsesByField).map(([fieldId, data]) => {
                const field = form.fields.find((f) => f.id === fieldId);
                return (
                  <Box key={fieldId}>
                    <Text fontSize="sm" fontWeight="bold" mb={4}>
                      {field?.label}
                    </Text>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={data}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name}: ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                );
              })}
            </SimpleGrid>
          </CardBody>
        </Card>
      )}

      {/* Empty State */}
      {analytics.totalSubmissions === 0 && (
        <Card bg="gray.50">
          <CardBody textAlign="center" py={12}>
            <Text color="gray.500" fontSize="lg">
              No submissions yet. Share your form to start collecting data!
            </Text>
          </CardBody>
        </Card>
      )}
    </VStack>
  );
}

export default AnalyticsDashboard;
