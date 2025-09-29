'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react';
import { apiClient } from '@/lib/api';
import toast from 'react-hot-toast';

interface ValidationTask {
  task_id: string;
  task_type: string;
  status: string;
  progress: number;
  message: string;
  created_at?: string;
  updated_at?: string;
  details: any;
}

interface ValidationStatusProps {
  taskId: string | null;
  onComplete?: () => void;
  onError?: (error: string) => void;
}

export function ValidationStatus({ taskId, onComplete, onError }: ValidationStatusProps) {
  const [task, setTask] = useState<ValidationTask | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPolling, setIsPolling] = useState(false);

  const checkTaskStatus = async () => {
    if (!taskId) return;

    setLoading(true);
    try {
      const result = await apiClient.getValidationStatus(taskId);
      setTask(result);

      // Handle completion
      if (result.status === 'completed') {
        setIsPolling(false);
        toast.success('Validation completed successfully!');
        onComplete?.();
      } else if (result.status === 'failed') {
        setIsPolling(false);
        const error = 'Validation failed: ' + (result.message || 'Unknown error');
        toast.error(error);
        onError?.(error);
      }
    } catch (error) {
      setIsPolling(false);
      const message = error instanceof Error ? error.message : 'Failed to check status';
      toast.error(message);
      onError?.(message);
    } finally {
      setLoading(false);
    }
  };

  const startPolling = () => {
    if (!taskId || isPolling) return;

    setIsPolling(true);
    // Initial check
    checkTaskStatus();

    // Poll every 2 seconds
    const interval = setInterval(async () => {
      if (!isPolling) {
        clearInterval(interval);
        return;
      }

      await checkTaskStatus();

      // Stop polling if task is completed or failed
      if (task && (task.status === 'completed' || task.status === 'failed')) {
        clearInterval(interval);
      }
    }, 2000);

    // Cleanup on unmount
    return () => clearInterval(interval);
  };

  const stopPolling = () => {
    setIsPolling(false);
  };

  useEffect(() => {
    if (taskId && !isPolling && task?.status !== 'completed' && task?.status !== 'failed') {
      startPolling();
    }

    return () => {
      stopPolling();
    };
  }, [taskId]);

  if (!taskId) return null;

  const getStatusIcon = () => {
    switch (task?.status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'running':
      case 'processing':
        return <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = () => {
    switch (task?.status) {
      case 'completed':
        return 'text-green-600';
      case 'failed':
        return 'text-red-600';
      case 'running':
      case 'processing':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          {getStatusIcon()}
          <span className="ml-2">Validation Progress</span>
        </CardTitle>
        <CardDescription>
          Track the status of your claims validation process
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {task && (
          <>
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className={getStatusColor()}>
                  {task.progress}% • {task.status}
                </span>
              </div>
              <Progress value={task.progress} className="w-full" />
            </div>

            {/* Status Message */}
            <Alert>
              <AlertDescription>{task.message}</AlertDescription>
            </Alert>

            {/* Task Details */}
            <div className="text-xs text-gray-600 space-y-1">
              <div>Task ID: <code className="bg-gray-100 px-1 rounded">{task.task_id}</code></div>
              <div>Started: {task.created_at ? new Date(task.created_at).toLocaleString() : 'Not available'}</div>
              <div>Updated: {task.updated_at ? new Date(task.updated_at).toLocaleString() : 'Not available'}</div>
            </div>

            {/* Controls */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={checkTaskStatus}
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>

              {isPolling && (task.status === 'running' || task.status === 'processing') && (
                <Button variant="outline" size="sm" onClick={stopPolling}>
                  Stop Monitoring
                </Button>
              )}

              {!isPolling && task.status !== 'completed' && task.status !== 'failed' && (
                <Button variant="outline" size="sm" onClick={startPolling}>
                  Start Monitoring
                </Button>
              )}
            </div>
          </>
        )}

        {!task && (
          <div className="text-center py-8">
            <Clock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">Loading task status...</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
