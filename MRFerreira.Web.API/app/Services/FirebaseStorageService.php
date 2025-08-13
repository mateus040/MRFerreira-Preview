<?php

namespace App\Services;

use Kreait\Firebase\Factory;

class FirebaseStorageService
{
    protected $storage;

    public function __construct()
    {
        $this->storage = (new Factory)
            ->withServiceAccount(storage_path('app/firebase-credentials.json'))
            ->createStorage();
    }

    public function getFileUrl($fileName)
    {
        $bucket = $this
            ->storage
            ->getBucket();
        
        $object = $bucket->object($fileName);

        return $object->signedUrl(new \DateTime('tomorrow'));
    }
}
