'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/protected-route';
import { FileUpload } from '@/components/file-upload';
import { WaterfallChart } from '@/components/charts/waterfall-chart';
import { DataTable } from '@/components/data-table';
import { ValidationStatus } from '@/components/validation-status';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth';
import { LogOut, BarChart3, Table, Play, Upload, FileText, RefreshCw } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { ValidationClaim } from '@/types/api';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import { exportToCSV } from '@/lib/export-utils';
import { Download } from 'lucide-react';

export default function DashboardPage() {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'upload' | 'charts' | 'table'>('upload');

  // Table state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);
  const [searchValue, setSearchValue] = useState('');
  const [filterValue, setFilterValue] = useState('all');

  // Validation state
  const [currentTaskId, setCurrentTaskId] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  // Fetch validation results for charts
  const { data: validationResults, error: validationError, mutate: refreshResults } = useSWR(
    activeTab === 'charts' ? '/validation-results' : null,
    async () => {
      try {
        return await apiClient.getValidationResults();
      } catch (error) {
        console.error('Failed to fetch validation results:', error);
        return { metrics: [], sample_claims: [] };
      }
    },
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  // Transform validation data for charts
  const claimCountsData = validationResults?.metrics?.map(metric => ({
    category: metric.error_type || 'No Error',
    value: metric.claim_count || 0,
  })) || [];

  const paymentAmountsData = validationResults?.metrics?.map(metric => ({
    category: metric.error_type || 'No Error',
    value: metric.total_paid_amount || 0,
  })) || [];

  // Fetch validation claims for table
  const { data: tableData, error: tableError, mutate: refreshTable } = useSWR(
    activeTab === 'table'
      ? `/validation-claims-${currentPage}-${pageSize}-${searchValue}-${filterValue}`
      : null,
    async () => {
      try {
        const result = await apiClient.getValidationClaims(
          currentPage,
          pageSize,
          filterValue === 'all' ? undefined : filterValue,
          searchValue || undefined
        );

        // Process data to add additional fields for rendering
        const processedClaims = result.claims.map(claim => ({
          ...claim,
          // Add any computed fields if needed
        }));

        return {
          claims: processedClaims,
          pagination: result.pagination,
          filters: result.filters,
        };
      } catch (error) {
        console.error('Failed to fetch validation claims:', error);
        return {
          claims: [],
          pagination: { total: 0, skip: 0, limit: pageSize, has_more: false },
          filters: { available_error_types: [] },
        };
      }
    },
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  const tableColumns = [
    {
      key: 'claim_id' as keyof ValidationClaim,
      header: 'Claim ID',
      sortable: true,
    },
    {
      key: 'status' as keyof ValidationClaim,
      header: 'Status',
      sortable: true,
    },
    {
      key: 'error_type' as keyof ValidationClaim,
      header: 'Error Type',
      sortable: true,
    },
    {
      key: 'error_explanation' as keyof ValidationClaim,
      header: 'Error Explanation',
      sortable: false,
      wrap: true,
      render: (value: any, row: ValidationClaim) => {
        if (Array.isArray(value)) {
          return value.map((item, index) => (
            <span key={index}>
              {item}
              {index < value.length - 1 && <br />}
            </span>
          ));
        }
        return value;
      },
    },
    {
      key: 'recommended_action' as keyof ValidationClaim,
      header: 'Recommended Action',
      sortable: false,
      wrap: true,
    },
    {
      key: 'paid_amount_aed' as keyof ValidationClaim,
      header: 'Amount',
      sortable: true,
    },
    {
      key: 'service_date' as keyof ValidationClaim,
      header: 'Service Date',
      sortable: true,
    },
  ];

  const filterOptions = tableData?.filters?.available_error_types?.map(type => ({
    label: type === 'No error' ? 'Valid Claims' : type,
    value: type,
  })) || [];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">
                  RCM Validation Engine
                </h1>
              </div>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab('upload')}
                className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer ${
                  activeTab === 'upload'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Upload className="h-4 w-4 inline mr-2" />
                Upload Files
              </button>
              <button
                onClick={() => setActiveTab('charts')}
                className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer ${
                  activeTab === 'charts'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <BarChart3 className="h-4 w-4 inline mr-2" />
                Charts
              </button>
              <button
                onClick={() => setActiveTab('table')}
                className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer ${
                  activeTab === 'table'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Table className="h-4 w-4 inline mr-2" />
                Results Table
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {activeTab === 'upload' && (
            <div className="space-y-6">
              {/* Technical Rules Upload */}
              <FileUpload
                title="Upload Technical Rules"
                description="Upload the technical rules PDF document defining service approval requirements and payment thresholds"
                acceptedFileTypes={['application/pdf']}
                uploadType="technical"
                onUploadComplete={(result) => {
                  console.log('Technical rules uploaded:', result);
                }}
              />

              {/* Medical Rules Upload */}
              <FileUpload
                title="Upload Medical Rules"
                description="Upload the medical rules PDF document defining diagnosis-service mappings and medical necessity criteria"
                acceptedFileTypes={['application/pdf']}
                uploadType="medical"
                onUploadComplete={(result) => {
                  console.log('Medical rules uploaded:', result);
                }}
              />

              {/* Claims Data Upload */}
              <FileUpload
                title="Upload Claims Data"
                description="Upload Excel or CSV file containing insurance claims data for validation"
                acceptedFileTypes={['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'text/csv']}
                uploadType="claims"
                onUploadComplete={(result) => {
                  console.log('Claims data uploaded:', result);
                }}
              />

              {/* Validation Trigger */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Run Validation</h3>
                      <p className="text-sm text-gray-600">
                        Start the validation process for uploaded claims against the rules
                      </p>
                    </div>
                    <Button
                      onClick={async () => {
                        try {
                          const result = await apiClient.startValidation();
                          if (result.task_id) {
                            setCurrentTaskId(result.task_id);
                            toast.success('Validation started! Monitoring progress below.');
                          } else {
                            // Show backend message for cases like "No claims to validate"
                            toast(result.message || 'Validation queued! Check results in the Charts and Table tabs.');
                          }
                          console.log('Validation started:', result);
                        } catch (error) {
                          const message = error instanceof Error ? error.message : 'Unknown error occurred';
                          toast.error(message);
                          console.error('Validation failed:', error);
                        }
                      }}
                      disabled={!!currentTaskId}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {currentTaskId ? 'Validation Running...' : 'Start Validation'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Validation Status */}
              {currentTaskId && (
                <ValidationStatus
                  taskId={currentTaskId}
                  onComplete={() => {
                    setCurrentTaskId(null);
                    // Refresh charts and table data when validation completes
                    refreshResults();
                    refreshTable();
                    toast.success('Validation completed! Results are now available.');
                  }}
                  onError={() => {
                    setCurrentTaskId(null);
                  }}
                />
              )}
            </div>
          )}

          {activeTab === 'charts' && (
            <div className="space-y-6">
              {/* Refresh Data Button */}
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  onClick={() => refreshResults()}
                  disabled={!validationResults}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Data
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Validation Charts
                  </CardTitle>
                  <CardDescription>
                    Waterfall charts showing error categories and payment amounts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Claims by Error Category</h3>
                      <WaterfallChart
                        title="Claim Counts"
                        data={claimCountsData}
                        valueFormatter={(value) => `${Math.abs(value)} claims`}
                        colorScheme="default"
                      />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Payment Amounts by Error Category</h3>
                      <WaterfallChart
                        title="Payment Amounts"
                        data={paymentAmountsData}
                        valueFormatter={(value) => `AED ${Math.abs(value).toLocaleString()}`}
                        colorScheme="default"
                      />
                    </div>
                  </div>

                  {/* Data Summary */}
                  {validationResults && validationResults.metrics && validationResults.metrics.length > 0 && (
                    <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-3">Validation Summary</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {validationResults.metrics.reduce((sum, metric) => sum + (metric.claim_count || 0), 0)}
                          </div>
                          <div className="text-sm text-gray-600">Total Claims Validated</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-red-600">
                            {validationResults.metrics.filter(m => m.error_type !== 'No error').reduce((sum, metric) => sum + (metric.claim_count || 0), 0)}
                          </div>
                          <div className="text-sm text-gray-600">Claims with Errors</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            {validationResults.metrics.filter(m => m.error_type === 'No error').reduce((sum, metric) => sum + (metric.claim_count || 0), 0)}
                          </div>
                          <div className="text-sm text-gray-600">Valid Claims</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {(!validationResults || !validationResults.metrics || validationResults.metrics.length === 0) && (
                    <div className="mt-8 text-center py-12">
                      <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No Validation Data Yet</h3>
                      <p className="text-gray-600">
                        Upload files and run validation to see the charts here.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'table' && (
            <div className="space-y-6">
              {/* Controls */}
              <div className="flex justify-end gap-2">
                {/* Export Buttons */}
                <Button
                  variant="outline"
                  onClick={() => {
                    if (tableData?.claims && tableData.claims.length > 0) {
                      const filename = `validation-results-${new Date().toISOString().split('T')[0]}`;
                      exportToCSV(tableData.claims, filename);
                      toast.success('Data exported successfully!');
                    } else {
                      toast.error('No data to export');
                    }
                  }}
                  disabled={!tableData?.claims || tableData.claims.length === 0}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>

                {/* Refresh Data Button */}
                <Button
                  variant="outline"
                  onClick={() => {
                    refreshTable();
                    setCurrentPage(1); // Reset to first page on refresh
                  }}
                  disabled={!tableData}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Data
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Table className="h-5 w-5 mr-2" />
                    Validation Results
                  </CardTitle>
                  <CardDescription>
                    Detailed results of claim validation with error types and recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DataTable
                    data={tableData?.claims || []}
                    columns={tableColumns}
                    loading={!tableData}
                    currentPage={currentPage}
                    totalPages={Math.ceil((tableData?.pagination?.total || 0) / pageSize)}
                    totalItems={tableData?.pagination?.total || 0}
                    pageSize={pageSize}
                    onPageChange={setCurrentPage}
                    onPageSizeChange={(newPageSize) => {
                      setPageSize(newPageSize);
                      setCurrentPage(1); // Reset to first page when page size changes
                    }}
                    searchValue={searchValue}
                    onSearchChange={(value) => {
                      setSearchValue(value);
                      setCurrentPage(1); // Reset to first page when searching
                    }}
                    filterOptions={filterOptions}
                    filterValue={filterValue}
                    onFilterChange={(value) => {
                      setFilterValue(value);
                      setCurrentPage(1); // Reset to first page when filtering
                    }}
                    onRefresh={() => {
                      refreshTable();
                      setCurrentPage(1);
                    }}
                    refreshing={false}
                  />
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
