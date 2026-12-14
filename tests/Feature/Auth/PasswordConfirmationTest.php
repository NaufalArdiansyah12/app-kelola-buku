<?php

namespace Tests\Feature\Auth;

use Tests\LibraryTestCase;

class PasswordConfirmationTest extends LibraryTestCase
{
    public function test_starter_account_endpoint_is_unavailable(): void
    {
        $this->post('/confirm-password')->assertNotFound();
        $this->actingAs($this->admin)->post('/confirm-password')->assertNotFound();
    }
}
