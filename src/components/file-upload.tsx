'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { apiClient } from '@/lib/api';
import toast from 'react-hot-toast';

interface FileUploadProps {
  onUploadComplete?: (result: any) => void;
  acceptedFileTypes: string[];
  uploadType: 'claims' | 'technical' | 'medical';
  title: string;
  description: string;
}

interface UploadState {
  file: File | null;
  status: 'idle' | 'uploading' | 'success' | 'error';
  progress: number;
  message: string;
}

export function FileUpload({
  onUploadComplete,
  acceptedFileTypes,
  uploadType,
  title,
  description,
}: FileUploadProps) {
  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    status: 'idle',
    progress: 0,
    message: '',
  });

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      if (rejectedFiles.length > 0) {
        toast.error('Invalid file type. Please upload a supported file format.');
        return;
      }

      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        setUploadState({
          file,
          status: 'idle',
          progress: 0,
          message: '',
        });
      }
    },
    []
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      [acceptedFileTypes.join(',')]: acceptedFileTypes,
    },
    maxFiles: 1,
    disabled: uploadState.status === 'uploading',
  });

  const handleUpload = async () => {
    if (!uploadState.file) return;

    setUploadState(prev => ({
      ...prev,
      status: 'uploading',
      progress: 0,
      message: 'Uploading file...',
    }));

    try {
      let result;
      if (uploadType === 'claims') {
        result = await apiClient.uploadClaimsFile(uploadState.file);
      } else {
        result = await apiClient.uploadRulesFile(
          uploadState.file,
          uploadType as 'technical' | 'medical'
        );
      }

      setUploadState(prev => ({
        ...prev,
        status: 'success',
        progress: 100,
        message: result.message,
      }));

      toast.success(result.message);
      onUploadComplete?.(result);

      // Reset after success
      setTimeout(() => {
        setUploadState({
          file: null,
          status: 'idle',
          progress: 0,
          message: '',
        });
      }, 3000);

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Upload failed';
      setUploadState(prev => ({
        ...prev,
        status: 'error',
        progress: 0,
        message,
      }));
      toast.error(message);
    }
  };

  const removeFile = () => {
    setUploadState({
      file: null,
      status: 'idle',
      progress: 0,
      message: '',
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="w-full">
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>

          {/* Drop zone */}
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
              isDragActive
                ? "border-blue-400 bg-blue-50"
                : uploadState.status === 'uploading'
                ? "border-gray-300 bg-gray-50 cursor-not-allowed"
                : "border-gray-300 hover:border-gray-400",
              uploadState.file && "border-green-300 bg-green-50"
            )}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center">
              {uploadState.status === 'uploading' ? (
                <Loader2 className="h-8 w-8 animate-spin text-gray-400 mb-2" />
              ) : uploadState.file ? (
                <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
              ) : (
                <Upload className="h-8 w-8 text-gray-400 mb-2" />
              )}

              {uploadState.file ? (
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900">
                    {uploadState.file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(uploadState.file.size)}
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-gray-600">
                    {isDragActive
                      ? "Drop the file here..."
                      : "Drag & drop a file here, or click to select"}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Supported formats: {acceptedFileTypes.join(', ')}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Progress bar */}
          {uploadState.status === 'uploading' && (
            <div className="space-y-2">
              <Progress value={uploadState.progress} className="w-full" />
              <p className="text-xs text-center text-gray-600">
                {uploadState.message}
              </p>
            </div>
          )}

          {/* Status message */}
          {(uploadState.status === 'success' || uploadState.status === 'error') && (
            <div className={cn(
              "flex items-center p-3 rounded-md text-sm",
              uploadState.status === 'success'
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            )}>
              {uploadState.status === 'success' ? (
                <CheckCircle className="h-4 w-4 mr-2" />
              ) : (
                <AlertCircle className="h-4 w-4 mr-2" />
              )}
              {uploadState.message}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2">
            {uploadState.file && uploadState.status === 'idle' && (
              <>
                <Button onClick={handleUpload}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload File
                </Button>
                <Button variant="outline" onClick={removeFile}>
                  <X className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
