<?php

namespace Tests\Feature\Auth;

use Tests\LibraryTestCase;

class EmailVerificationTest extends LibraryTestCase
{
    public function test_starter_account_endpoint_is_unavailable(): void
    {
        $this->post('/email/verification-notification')->assertNotFound();
        $this->actingAs($this->admin)->post('/email/verification-notification')->assertNotFound();
    }
}
