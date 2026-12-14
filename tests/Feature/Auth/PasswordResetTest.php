<?php

namespace Tests\Feature\Auth;

use Tests\LibraryTestCase;

class PasswordResetTest extends LibraryTestCase
{
    public function test_starter_account_endpoint_is_unavailable(): void
    {
        $this->post('/forgot-password')->assertNotFound();
        $this->actingAs($this->admin)->post('/forgot-password')->assertNotFound();
    }
}
